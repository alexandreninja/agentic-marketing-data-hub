// Run after the dashboard build. All captures use the real offline views.
import {chromium} from 'playwright';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {acceptNotice} from '../tests/notice-helper.mjs';
const folder=process.argv[2];
if(!folder)throw Error('Supply an output directory');
await mkdir(folder,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
const dist=new URL('../dist/',import.meta.url);
try {
  const viewport={width:520,height:1320};
  for(const en of [false,true]) {
    for(const hub of [false,true]){
      const page=await browser.newPage({viewport,deviceScaleFactor:2,offline:true,reducedMotion:'reduce',colorScheme:'light'});
      page.setDefaultTimeout(7000);
      const file=hub?(en?'hub.en':'databuilder'):(en?'dashboard.en':'agentic-marketing-data-hub');
      await page.goto(new URL(file+'.html',dist).href);
      await acceptNotice(page);
      if(!hub){
        await page.locator('#enter').click();
        await page.locator('.heading h2').waitFor();
      }
      for(const name of (hub?['hub']:['executive','movimento','atlantico'])){
        if(!hub && name!=='executive'){
          await page.locator('#customExperience').click();
          await page.locator('.look').filter({has:page.locator('input[value="'+name+'"]')}).click();
          await page.locator('#chooseLook [type=submit]').click();
          await page.locator('#dialog').waitFor({state:'hidden'});
        }
        if(!hub) await page.waitForFunction(()=>!document.querySelector('#toast').textContent);
        await page.mouse.move(0,viewport.height-1);
        await page.evaluate(()=>document.fonts.ready);
        const clip=await page.evaluate(hub=>{
          const rect=selector=>document.querySelector(selector).getBoundingClientRect();
          const top=rect(hub?'.trend-panel':'.heading').top;
          const bottom=rect(hub?'.trend-panel':'#kpis').bottom;
          return {x:0,y:Math.floor(top)-6,width:innerWidth,height:Math.ceil(bottom-top)+12};
        },hub);
        const path=join(folder,['compact',name,en?'en':'pt'].join('-')+'.png');
        const bytes=await page.screenshot({path,clip,animations:'disabled'});
        console.log(path,bytes.length,clip);
      }
      await page.close();
    }
  }
} finally {await browser.close()}
