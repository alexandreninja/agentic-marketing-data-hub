import {acceptNotice} from './notice-helper.mjs';
// Run after npm run build. No server or network access needed.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';

const root=new URL('../',import.meta.url);
const stories=JSON.parse(await readFile(new URL('portal/story.json',root)));
const widths=[320,330,339,346,360,361,375,390,420,421,480,520,521,575,600,605,610,620,621,680,681,720,768,810,811,820,880,910,920,930,959,960,1024,1090,1119,1120,1152,1280,1440];
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
const report={browser:browser.version(),widths,errors:[],languages:{}};
const settle=page=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(done)))));
const state=page=>page.evaluate(()=>{
  const q=selector=>document.querySelector(selector);
  const rail=q('.timeline').getBoundingClientRect();
  const limit=document.documentElement.scrollHeight-innerHeight;
  const offset=q('.mast').getBoundingClientRect().height+12;
  const points=Array.from(document.querySelectorAll('.point'));
  return {
    percent:Number(q('.percent').getAttribute('aria-valuenow')),
    fraction:scrollY/limit,fill:q('.progress').getBoundingClientRect().width/rail.width,
    current:points.findIndex(a=>a.hasAttribute('aria-current'))+1,
    reached:points.filter(a=>a.classList.contains('reached')).length,
    words:Number(q('.remaining').dataset.words),time:q('.remaining').textContent,
    error:Math.max(...points.map(a=>{
      const pin=a.querySelector('.pin').getBoundingClientRect();
      const at=q(a.hash).getBoundingClientRect().top+scrollY-offset;
      return Math.abs(pin.x+pin.width/2-rail.x-rail.width*at/limit);
    })),
  };
});

async function checkGeometry(page,width,height) {
  await page.setViewportSize({width,height});
  await settle(page);
  const layout=await page.evaluate(()=>{
    const q=s=>document.querySelector(s);
    const rect=node=>node.getBoundingClientRect();
    const label=q('.tagline');
    const spans=[...label.querySelectorAll('.pair span:not(.dot)')];
    const visibleDots=[...label.querySelectorAll('.dot')].filter(n=>n.offsetWidth);
    const rows=Object.values(Object.groupBy(spans,el=>rect(el).top)).map(row=>row.length);
    const nav=q('#nav');
    const pins=[...document.querySelectorAll('.point')];
    const controls=[...document.querySelectorAll('.line>*')].filter(n=>n.offsetWidth);
    const right=el=>rect(el).right;
    return {
      rows,
      overflow:document.documentElement.scrollWidth>innerWidth+1 || nav.scrollWidth>nav.clientWidth+1,
      clipped:controls.some((el,i)=>right(el)>innerWidth || i>0 && right(controls[i-1])>rect(el).left+1),
      wrapped:spans.some(el=>el.getClientRects().length!==1 || el.offsetHeight>parseFloat(getComputedStyle(el).lineHeight)+1),
      isolated:visibleDots.some(dot=>!spans.some(s=>right(s)<=rect(dot).left+1 && rect(s).top===rect(dot).top)
        || !spans.some(s=>rect(s).left>=right(dot)-1 && rect(s).top===rect(dot).top)),
      outside:spans.some(el=>right(el)>right(label)+1 || rect(el).left<rect(label).left-1),
      overlap:pins.some((el,i)=>rect(el).width<23.9 || i>0 && right(pins[i-1])>rect(el).left+.1),
      missed:pins.some(a=>{
        const pin=rect(a.querySelector('.pin'));
        return document.elementFromPoint(pin.x+pin.width/2,pin.y+pin.height/2)?.closest('a')!==a;
      }),
      separators:visibleDots.length,
    };
  });
  const {rows,separators,...issues}=layout;
  const message=width+'x'+height+' '+JSON.stringify(layout);
  assert.ok(!Object.values(issues).some(Boolean),message);
  assert.ok(['4','2,2','1,1,1,1'].includes(rows.join()),message);
  assert.equal(separators,4-rows.length,message);
  assert.ok((await state(page)).error<1,message);
  return rows.join('+');
}

async function verify(lang,mobile) {
  const page=await browser.newPage({offline:true,reducedMotion:'reduce',isMobile:mobile,hasTouch:mobile,
    viewport:mobile?{width:390,height:844}:{width:1440,height:960}});
  page.setDefaultTimeout(6000);
  page.on('pageerror',e=>report.errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text())});
  page.on('request',r=>{if(/^https?:/.test(r.url()))report.errors.push(r.url())});
  await page.goto(new URL('dist/index'+(lang==='en'?'.en':'')+'.html',root).href);
  await acceptNotice(page);
  await page.evaluate(()=>document.fonts.ready);
  await settle(page);
  const count=stories[lang].chapters.map(c=>[c.title,...c.paragraphs,c.discovery?.bridge]
    .join(' ').match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu).length);
  const sum=values=>values.reduce((a,b)=>a+b,0);
  const total=sum(count);
  assert.equal((await state(page)).percent,0);
  assert.equal((await state(page)).words,total);
  assert.equal(await page.locator('.total').textContent(),Math.ceil(total/200)+(lang==='pt'?' min de leitura':' min read'));
  assert.equal(await page.locator('.act-title').count(),3);
  const pins=page.locator('.point');
  assert.equal(await pins.count(),8);
  const photo=Buffer.from((await page.locator('footer img').getAttribute('src')).split(',')[1],'base64');
  report.portrait=createHash('sha256').update(photo).digest('hex');
  assert.equal(report.portrait,'2c74e58dafa06be8aecea2bd4a9183c748eac7da8b6233272366f47c929abc4a');
  const checks=[];
  for(const i of [1,2,3,4,5,6,7,8,3,1]){
    const a=pins.nth(i-1);
    if(mobile) await a.tap();
    else await a.click();
    await settle(page);
    const s=await state(page);
    assert.equal(s.current,i,JSON.stringify(s));
    assert.equal(s.reached,i);
    assert.equal(s.words,sum(count.slice(i-1)));
    assert.ok(Math.abs(s.fill-s.fraction)<.001 && s.error<1);
    assert.ok(s.time.includes(Math.ceil(s.words/200)+' min'));
    assert.ok(await page.locator('#chapter-'+i).evaluate(el=>el.getBoundingClientRect().top>=document.querySelector('.mast').getBoundingClientRect().bottom));
    checks.push([i,s.percent,s.words]);
  }
  await page.goBack();
  await settle(page);
  assert.equal((await state(page)).current,3);
  await page.goForward();
  await settle(page);
  assert.equal((await state(page)).current,1);
  await pins.first().focus();
  for(const key of ['End','Home','ArrowRight']) await page.keyboard.press(key);
  assert.equal(await page.locator('.point:focus').getAttribute('href'),'#chapter-2');
  await page.keyboard.press('Enter');
  await settle(page);
  assert.equal(await page.locator('article:focus').getAttribute('id'),'chapter-2');
  assert.equal((await state(page)).current,2);
  const scroll=async fraction=>{
    await page.evaluate(f=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*f),fraction);
    await settle(page);
    return state(page);
  };
  const halfway=await scroll(.5);
  assert.ok(Math.abs(halfway.percent-50)<=1 && halfway.words>0 && halfway.words<total);
  await page.waitForTimeout(250);
  assert.deepEqual(await state(page),halfway);
  const end=await scroll(1);
  assert.deepEqual([end.percent,end.words,end.reached],[100,0,8]);
  assert.deepEqual(await scroll(.5),halfway);
  const start=await scroll(0);
  assert.deepEqual([start.percent,start.words,start.reached],[0,total,0]);
  assert.equal(await page.evaluate(()=>document.getAnimations().length),0);
  const rows={};
  if(mobile) {
    for(const [width,height] of [[320,640],[844,390],[390,844]]) {
      await checkGeometry(page,width,height);
      await pins.nth(6).tap();
      await settle(page);
      assert.equal((await state(page)).current,7);
    }
  } else {
    for(const width of widths)rows[width]=await checkGeometry(page,width,900);
    await pins.nth(4).click();
    await settle(page);
    await page.locator('.languages a:not([aria-current])').click();
    await acceptNotice(page);
    await page.evaluate(()=>document.fonts.ready);
    await settle(page);
    assert.equal((await state(page)).current,5);
  }
  const result=report.languages[lang]??={words:total,chapterWords:count};
  if(!mobile)result.footer=rows;
  result[mobile?'touch':'desktop']={chapterPercentWords:checks,midpoint:halfway.percent,end:end.percent};
  await page.close();
}
try {
  for(const lang of ['pt','en'])for(const mobile of [false,true])await verify(lang,mobile);
  assert.deepEqual(report.errors,[]);
  await writeFile(new URL('review/timeline.json',root),JSON.stringify(report,null,2)+'\n');
  console.log('Timeline, text position, hash navigation, touch, keyboard, rotation and footer OK');
} finally {await browser.close()}
