// Offline regression for the same embedded illustration in both portals.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {acceptNotice} from './notice-helper.mjs';

const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
const errors=[];
const original=await readFile(new URL('../docs/visual/hub.svg',import.meta.url),'utf8');
const settle=page=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(done)))));
async function seek(page,fraction) {
  await page.evaluate(f=>{
    const {top,height}=document.querySelector('.hub-scene').getBoundingClientRect();
    const y=scrollY+top+1-parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--anchor'))
      +12-document.querySelector('.hub-stage').offsetHeight;
    scrollTo({top:y+f*height,behavior:'instant'});
  },fraction);
  await settle(page);
  return page.evaluate(()=>{
    const scene=document.querySelector('.hub-scene');
    const opacity=s=>Number(getComputedStyle(scene.querySelector(s)).opacity);
    return {
      sky:opacity('.hub-sky'),title:opacity('strong span'),
      plates:['inferior','central','superior'].map(name=>opacity('#scene-camada-'+name)),
      light:opacity('#scene-ponto-violeta-03'),trace:opacity('#scene-fluxo'),
      styles:[...scene.querySelectorAll('[style]')].map(n=>n.getAttribute('style')),
      height:document.documentElement.scrollHeight
    };
  });
}
async function check(width,height,en,mode='scroll') {
  const page=await browser.newPage({offline:true,viewport:{width,height},hasTouch:width<1000,
    javaScriptEnabled:mode!=='no-js',reducedMotion:mode==='reduce'?'reduce':'no-preference'});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(['error','warning'].includes(m.type())) errors.push(m.text())});
  page.setDefaultTimeout(6000);
  await page.goto(new URL('../dist/index'+(en?'.en':'')+'.html#chapter-7',import.meta.url).href);
  if(mode!=='no-js') {
    await acceptNotice(page);
    await page.evaluate(()=>document.fonts.ready);
    await page.locator('.point[href="#chapter-7"][aria-current]').waitFor();
    await settle(page);
  }
  const stage=page.locator('.hub-stage');
  const art=page.locator('#scene-hub');
  assert.equal(await page.locator('article').count(),8);
  assert.equal(await page.locator('.act-title').count(),3);
  assert.equal(await page.locator('#hub').count(),1);
  assert.equal(await stage.locator('a,button,img').count(),0);
  assert.match(await art.getAttribute('aria-label'),en?/Three/:/Três/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const title=await stage.locator('strong').boundingBox(),svg=await art.boundingBox();
  assert.ok(Math.abs(svg.width/svg.height-1.6)<.001);
  if(height>=width) assert.ok(title.y+title.height<svg.y && svg.width>=width*.75);
  if(mode==='scroll'){
    assert.equal(await stage.evaluate(n=>getComputedStyle(n).position),'sticky');
    const early=await seek(page,.10);
    assert.ok(early.sky>0 && early.sky<1 && early.title===0);
    const first=await seek(page,.34);
    assert.ok(first.title===1 && first.plates[0]>0 && first.plates[1]===0);
    const middle=await seek(page,.46);
    assert.ok(middle.plates[0]===1 && middle.plates[1]>0 && middle.plates[2]===0);
    const third=await seek(page,.58);
    assert.ok(third.plates[1]===1 && third.plates[2]>0 && third.plates[2]<1);
    const flow=await seek(page,.67);
    assert.ok(flow.trace>0 && flow.light===0);
    const end=await seek(page,.91);
    assert.deepEqual(end.plates,[1,1,1]);
    assert.equal(end.light,1);
    assert.deepEqual(end.styles,[]);
    assert.equal(end.height,early.height);
    assert.deepEqual(await seek(page,.96),end);
    assert.deepEqual(await seek(page,.46),middle);
    await seek(page,1.24);
    assert.ok((await stage.boundingBox()).y<0);
    assert.ok((await page.locator('#heading-7').boundingBox()).y<height);
    assert.deepEqual(await seek(page,.91),end);
    if(width===1440){
      // Compare the actual final render against the canonical ungrouped SVG
      // in exactly the same viewport, including portal styles and filters.
      const clip=await stage.boundingBox();
      const final=await page.screenshot({clip});
      await art.evaluate((svg,source)=>{
        svg.outerHTML=source.replace('<svg ','<svg id="scene-hub" ');
      },original);
      assert.ok(final.equals(await page.screenshot({clip})),'SVG differs at rest');
    }
  }else{
    assert.notEqual(await stage.evaluate(n=>getComputedStyle(n).position),'sticky');
    assert.equal(await stage.locator('[style]').count(),0);
  }
  console.log(width,height,en?'EN':'PT',mode,'OK');
  await page.close();
}
try {
  for(const en of [false,true]) {
    for(const [width,height] of [[1440,900],[768,1024],[390,844]]) await check(width,height,en);
    await check(390,844,en,'reduce');
    await check(1440,900,en,'no-js');
    await check(844,390,en,'short');
  }
  assert.deepEqual(errors,[]);
} finally {await browser.close()}
