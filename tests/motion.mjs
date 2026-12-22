import {acceptNotice} from './notice-helper.mjs';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {makeServer} from '../scripts/server.mjs';

const server=makeServer();
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port+'/agentic-marketing-data-hub/';
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
const dir=process.env.MOTION_DIR;
const report={browser:browser.version(),touch:[],downloads:[],errors:[]};
const dist=new URL('../dist/',import.meta.url);
function watch(page) {
  page.setDefaultTimeout(18000);
  page.on('pageerror',e=>report.errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error') report.errors.push(m.text())});
}
try {
  const local=await browser.newPage({offline:true,viewport:{width:320,height:844}});
  watch(local);
  await local.goto(new URL('index.html',dist).href);
  await acceptNotice(local);
  await local.locator('#case .cta').click();
  await local.frameLocator('iframe').locator('#enter').waitFor();
  assert.ok(await local.evaluate(()=>document.documentElement.scrollWidth<=320));
  await local.locator('nav a').first().click();
  await acceptNotice(local);
  await local.locator('#hub .cta').click();
  await acceptNotice(local);
  await local.getByRole('heading',{name:'Visão geral'}).waitFor();
  await local.getByRole('link',{name:'Portfólio do autor'}).click();
  await local.locator('#hub').waitFor();
  report.offlineReturn=true;
  await local.close();
  for (const width of [320,390]) {
    const page=await browser.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    watch(page);
    await page.goto(base);
    await acceptNotice(page);
    await page.locator('#menu').tap();
    await page.locator('#theme').tap();
    await page.locator('html.dark').waitFor();
    await page.locator('#menu').tap();
    await page.getByRole('button',{name:'Movimento',exact:true}).tap();
    await page.locator('.expand').scrollIntoViewIfNeeded();
    const box=await page.locator('.expand').boundingBox();
    const session=await page.context().newCDPSession(page);
    for (const [type,x] of [['touchStart',.8],['touchMove',.45],['touchMove',.2],['touchEnd',0]]) {
      // A zero-duration CDP fling can suppress the next tap's click in Chrome.
      if(type!=='touchStart') await page.waitForTimeout(type==='touchEnd'?150:90);
      await session.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x:box.x+box.width*x,y:box.y+box.height/2}]:[]});
    }
    assert.equal(await page.locator('.switch [aria-pressed=true]').innerText(),'Atlântico');
    // Allow the emulated swipe to settle before initiating a separate tap.
    await page.waitForTimeout(450);
    await page.locator('.zoom').evaluate(el=>el.scrollIntoView({block:'center'}));
    await page.locator('.zoom').tap();
    await page.getByRole('dialog').waitFor();
    assert.match(await page.locator('#zoom-title').innerText(),/Atlântico/);
    assert.ok(await page.locator('.pan-hint').isVisible());
    await page.locator('dialog div').focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(()=>document.querySelector('dialog div').scrollLeft>0);
    await page.locator('dialog[open] button').tap();
    await page.getByRole('checkbox',{name:'Meta Ads'}).tap();
    assert.equal(await page.locator('output b').first().innerText(),'1.179');
    await page.locator('#case .cta').tap();
    await acceptNotice(page.frameLocator('iframe'));
    await page.frameLocator('iframe').locator('#enter').tap();
    await page.frameLocator('iframe').locator('.heading h2').waitFor();
    await page.locator('nav a').first().tap();
    await acceptNotice(page);
    await page.locator('#hub .cta').tap();
    await acceptNotice(page);
    await page.getByRole('button',{name:'2º tri'}).tap();
    assert.equal(await page.getByLabel('Data inicial').inputValue(),'2026-04-01');
    await page.getByRole('link',{name:'Portfólio do autor'}).tap();
    await page.locator('#hub').waitFor();
    report.touch.push(width);
    await page.close();
  }
  const links=await browser.newPage();
  watch(links);
  await links.goto(base);
  await acceptNotice(links);
  for(const a of await links.locator('a[download]').all()){
    const expected=await a.getAttribute('download');
    const source=await a.getAttribute('href');
    const event=links.waitForEvent('download');
    await a.click();
    const download=await event;
    assert.equal(download.suggestedFilename(),expected);
    assert.ok((await readFile(await download.path())).equals(await readFile(new URL(source,dist))));
    report.downloads.push(expected);
  }
  assert.equal(report.downloads.length,3);
  const viewport={width:1280,height:800};
  const page=await browser.newPage({viewport,recordVideo:dir?{dir,size:viewport}:undefined});
  watch(page);
  const pause=ms=>page.waitForTimeout(dir?ms:Math.min(ms,700));
  await page.goto(base);
  await acceptNotice(page);
  await page.evaluate(()=>document.fonts.ready);
  await pause(1250);
  await page.locator('#case .cta').hover();
  await pause(600);
  assert.notEqual(await page.locator('#case .cta').evaluate(el=>getComputedStyle(el).transform),'none');
  report.hover=true;
  for (const name of ['Movimento','Atlântico']) {
    await page.getByRole('button',{name,exact:true}).click();
    assert.ok(await page.locator('.expand img:visible').evaluate(el=>el.getAnimations().length>0));
    await pause(950);
  }
  await page.locator('.zoom').click();
  await pause(1500);
  await page.keyboard.press('Escape');
  for(const id of ['metodo','hub']){
    await page.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'smooth'}));
    await pause(1500);
    if(id==='metodo') {
      await page.getByRole('checkbox',{name:'TikTok Ads'}).click();
      await pause(1050);
      await page.getByRole('checkbox',{name:'Google Ads'}).click();
      await pause(1100);
    }
  }
  await page.locator('footer#autor').evaluate(el=>el.scrollIntoView({behavior:'smooth'}));
  await pause(1650);
  assert.deepEqual(await page.locator('footer a:not(.to-top)').allInnerTexts(),['GitHub','LinkedIn']);
  await page.locator('footer a').first().hover();
  await pause(650);
  await page.locator('#hub .cta').click();
  await acceptNotice(page);
  await page.getByRole('heading',{name:'Visão geral'}).waitFor();
  await pause(1450);
  await page.getByRole('button',{name:'2º tri'}).click();
  await pause(1300);
  await page.getByRole('button',{name:'Reutilizar',exact:true}).click();
  await page.getByRole('dialog').waitFor();
  await pause(2100);
  await page.keyboard.press('Escape');
  await pause(800);
  report.transitions=['Executive','Movimento','Atlântico','zoom','canais','rodapé','Hub','2º tri','Reutilizar'];
  const video=page.video();
  await page.close();
  if(video) {
    const output=join(dir,'transicoes.webm');
    await video.saveAs(output);
    await video.delete();
    const player=await browser.newPage();
    await player.goto(pathToFileURL(output).href);
    const size=await player.locator('video').evaluate(async v=>{
      v.muted=true;
      await v.play();
      await new Promise(done=>v.requestVideoFrameCallback(done));
      return [v.videoWidth,v.videoHeight];
    });
    assert.deepEqual(size,[1280,800]);
    report.video=size;
  }
  assert.deepEqual(report.errors,[]);
  await writeFile(new URL('../review/interactions.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
  console.log(report);
} finally {
  console.log(report.errors);
  await browser.close();
  server.close();
}
