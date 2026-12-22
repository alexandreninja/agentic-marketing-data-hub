import {acceptNotice} from '../tests/notice-helper.mjs';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
try {
  for(const en of [false,true]){
    const p=await browser.newPage({offline:true,viewport:{width:1440,height:960},reducedMotion:'reduce'});
    const capture=async id=>{
      await p.evaluate(()=>document.fonts.ready);
      await p.waitForFunction(()=>!document.querySelector('#toast').textContent);
      await p.mouse.move(0,0);
      await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
      await p.screenshot({path:fileURLToPath(new URL('../review/screenshots/'+id+(en?'-en':'')+'.png',import.meta.url))});
    };
    await p.goto(new URL('../dist/'+(en?'dashboard.en':'agentic-marketing-data-hub')+'.html',import.meta.url).href);
    await acceptNotice(p);
    await p.locator('#enter').click();
    await p.locator('.heading h2').waitFor();
    await p.locator('[data-act=filters]:visible').first().click();
    await p.locator('#f-objective').selectOption('Inscrições');
    await capture('filters');
    await p.locator('[data-act=apply]:visible').first().click();
    await p.locator('#nav [data-val=results]').click();
    await p.locator('[data-result-group]').first().waitFor();
    await capture('results');
    const text=await p.locator('#content').innerText();
    assert.match(text,/452/);
    assert.match(text,/145[.,]13/);
    assert.match(text,/4[.,]75/);
    assert.match(text,/13[.,]796/);
    await p.close();
  }
} finally {await browser.close()}
