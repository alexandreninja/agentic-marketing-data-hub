// Pass the directory containing the unmodified reference index.html for paired captures.
import {chromium} from 'playwright';
import {mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {acceptNotice} from './notice-helper.mjs';

const baseline=process.argv[2];
const dist=new URL('../dist/',import.meta.url);
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
const errors=[];
const samples=[
  ['desktop',1440,900,1,1,'sheet'],
  ['retina',1440,900,2,1,'sheet'],
  ['tablet',820,1100,2,1,'engineering'],
  ['zoom',1440,900,1,1.25,'engineering'],
  ['mobile',390,844,1,1,'sheet','executive'],
  ['phone',390,844,2,1,'executive'],
];
async function open(url,width,height,dpr,zoom=1) {
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:dpr,offline:true,reducedMotion:'reduce'});
  page.setDefaultTimeout(5000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await page.goto(url);
  await acceptNotice(page);
  await page.evaluate(async zoom=>{
    document.documentElement.style.zoom=zoom;
    await document.fonts.ready;
  },zoom);
  return page;
}
async function capture(before) {
  const dir=resolve('review/screenshots',before?'before':'.');
  await mkdir(dir,{recursive:true});
  for(const [label,w,h,dpr,zoom,...assets] of samples){
    const page=await open(before?pathToFileURL(resolve(baseline,'index.html')).href:new URL('index.html',dist).href,w,h,dpr,zoom);
    for(const asset of assets){
      const node=asset==='executive'?page.locator('.expand'):page.locator('.diagram').nth(asset==='sheet'?0:3);
      await node.scrollIntoViewIfNeeded();
      const stats=await node.evaluate(async el=>{
        const img=el.querySelector('img:not([hidden])');
        if(img)await img.decode();
        const tree=el.querySelector('.plate')?.shadowRoot;
        const rect=(img||el).getBoundingClientRect();
        return [devicePixelRatio,rect.width,rect.height,getComputedStyle(el).transform,
          img?[img.naturalWidth,img.naturalHeight,img.currentSrc===img.src?'full':'compact']:
            [tree.querySelector('main').className,getComputedStyle(tree.querySelector('p')).fontSize]];
      });
      console.log(before?'before':'after',label,asset,JSON.stringify(stats));
      await node.screenshot({path:resolve(dir,'focus-'+asset+'-'+label+'.png'),scale:'device',animations:'disabled'});
    }
    await page.close();
  }
}
try {
  if(baseline){await capture(true);await capture(false)}
  for(const lang of ['pt','en']){
    const page=await open(new URL(lang==='pt'?'index.html':'index.en.html',dist).href,390,844,2);
    assert.equal(await page.locator('.diagram[aria-label] .plate').count(),6);
    for(const width of [320,360,390,480,540,560,570,571,610,620,640,680,768,820,920,959,960,1024,1100,1280,1440]){
      await page.setViewportSize({width,height:900});
      const issues=await page.evaluate(async()=>{
        await document.fonts.ready;
        const issues=[];
        for(const button of document.querySelectorAll('.diagram')){
          const tree=button.querySelector('.plate').shadowRoot;
          if(!tree.querySelector('main.'+button.dataset.plate)||tree.querySelector('img,canvas'))issues.push('invalid scene');
          for(const el of tree.querySelectorAll('*')){
            if(el.clientWidth && el.scrollWidth>el.clientWidth+1)
              issues.push([button.dataset.plate,el.localName,el.className,el.scrollWidth-el.clientWidth]);
          }
        }
        if(document.documentElement.scrollWidth>innerWidth)issues.push('page overflow');
        for(const img of document.querySelectorAll('picture img')){
          if(img.loading==='lazy')img.loading='eager';
          await img.decode();
          if((innerWidth<=570)===(img.currentSrc===img.src))issues.push('picture source');
        }
        return issues;
      });
      if(issues.length) errors.push([lang,width,issues]);
    }
    await page.setViewportSize({width:360,height:780});
    const diagram=page.locator('[data-plate=engineering]');
    await diagram.focus();
    await page.keyboard.press('Enter');
    const modal=page.locator('dialog[open]');
    await modal.locator('.plate svg').first().waitFor();
    await page.keyboard.press('Escape');
    assert.ok(await diagram.evaluate(el=>el===document.activeElement));
    for(const selector of ['.expand','.hub-preview']){
      await page.locator(selector).click();
      const full=modal.locator('img');
      await full.waitFor();
      assert.ok(await full.evaluate(async img=>{await img.decode();return img.naturalWidth===1440}));
      await page.keyboard.press('Escape');
    }
    await page.close();
  }
  if(errors.length)console.log(JSON.stringify(errors));
  assert.equal(errors.length,0);
  console.log('OK PT/EN · 21 widths · offline · native figures · full zoom · focus');
} finally {await browser.close()}
