import {acceptNotice} from '../tests/notice-helper.mjs';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import {makeServer} from './server.mjs';

const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
const server=makeServer();
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port+'/agentic-marketing-data-hub/';
const save=async (page,name)=>{
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:fileURLToPath(new URL('../review/screenshots/'+name+'.png',import.meta.url))});
  console.log(name);
};
try {
  for(const en of [false,true]){
    const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
    await page.goto(base+'developer/'+(en?'?lang=en':''));
    await acceptNotice(page);
    await page.getByRole('heading',{name:en?'Overview':'Visão geral',exact:true}).waitFor();
    assert.equal(await page.locator('[data-metric=leads][data-raw]').first().getAttribute('data-raw'),'748');
    await save(page,en?'hub-en':'databuilder-light');
  }
  const page=await browser.newPage({offline:true,viewport:{width:1440,height:960},reducedMotion:'reduce'});
  await page.goto(new URL('../dist/dashboard.en.html',import.meta.url).href);
  await acceptNotice(page);
  await page.locator('#enter').click();
  await page.locator('.heading h2').waitFor();
  assert.equal(await page.locator('.heading h2').innerText(),'Overview');
  for(const name of ['executive','movimento','atlantico']) {
    await page.locator('#customExperience').click();
    await page.locator('.look').filter({has:page.locator('input[value="'+name+'"]')}).click();
    await page.locator('.lights label').filter({has:page.locator('input[value=light]')}).click();
    await page.locator('#chooseLook [type=submit]').click();
    await page.locator('#dialog').waitFor({state:'hidden'});
    await page.waitForFunction(()=>!document.querySelector('#toast').textContent);
    assert.equal(await page.locator('body').getAttribute('data-layout'),name);
    await save(page,name+'-en');
  }
} finally {await browser.close();server.close()}
