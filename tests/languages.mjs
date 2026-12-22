import {acceptNotice} from './notice-helper.mjs';
import {chromium} from 'playwright';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {makeServer,queryApi} from '../scripts/server.mjs';

const server=makeServer();
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port;
const base=origin+'/agentic-marketing-data-hub/';
const report={browser:browser.version(),widths:[320,390,768,1024,1440],checks:[],errors:[]};
const dist=new URL('../dist/',import.meta.url);
const page=await browser.newPage({reducedMotion:'reduce',locale:'en-US'});
page.on('pageerror',error=>report.errors.push(error.message));
page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text())});
page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(origin+'/'))report.errors.push(r.url())});
page.setDefaultTimeout(20000);
const lang=async code=>assert.equal(await page.locator('html').getAttribute('lang'),code);
const link=name=>page.getByRole('link',{name,exact:true});
async function sizes(id) {
  for(const width of report.widths){
    await page.setViewportSize({width,height:width>=1024?1000:844});
    await page.evaluate(()=>document.fonts.ready);
    const over=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    assert.ok(over<=1,id+' '+width+' '+over);
    if(width===390||(width===1440&&id==='portal')) {
      await page.evaluate(()=>Promise.all([...document.querySelectorAll('img[src]')].map(i=>{i.loading='eager';return i.decode()})));
      await page.screenshot({path:fileURLToPath(new URL('../review/screenshots/'+id+(width===390?'-mobile':'')+'-en.png',import.meta.url)),fullPage:id==='portal'});
    }
  }
}
try{
  await page.goto(base);
  await acceptNotice(page);
  await lang('pt-BR');
  assert.deepEqual(await page.locator('.languages a').allTextContents(),['PT','EN']);
  await link('English').click();
  await acceptNotice(page);
  await lang('en');
  await sizes('portal');
  assert.equal(await page.locator('output b').first().innerText(),'1,780');
  assert.equal(await page.locator('output b').last().innerText(),'748');
  assert.ok(await page.locator('meta[property="og:image"]').getAttribute('content').then(v=>v.endsWith('thumbnail-en.png')));
  assert.deepEqual(await page.locator('.switch button').allTextContents(),['Executive','Motion','Atlantic']);
  await page.locator('nav a[href="#metodo"]').click();
  await link('Português').click();
  await acceptNotice(page);
  await lang('pt-BR');
  assert.ok(page.url().endsWith('#metodo'));
  await link('English').click();
  await acceptNotice(page);
  await lang('en');
  for (const a of await page.locator('a[download]').all()){
    const event=page.waitForEvent('download');
    const href=await a.getAttribute('href');
    await a.click();
    const download=await event;
    assert.ok((await readFile(await download.path())).equals(await readFile(new URL(href,dist))));
  }
  report.checks.push('PT default in en-US, English and back, anchors, metadata and three English downloads');
  await page.locator('#case .cta').click();
  await lang('en');
  await link('Português').click();
  await lang('pt-BR');
  await link('English').click();
  await acceptNotice(page.frameLocator('iframe'));
  const frame=page.frameLocator('iframe');
  assert.equal(await frame.locator('#enter').innerText(),'Explore the dashboard');
  await frame.locator('#enter').click();
  await frame.locator('.heading h2').waitFor();
  assert.equal(await frame.locator('.heading h2').innerText(),'Overview');
  await frame.locator('[data-act=customize]').click();
  for(const el of await frame.locator('[data-kpi]').all()) await el.setChecked(['spend','imp','leads','cplConsolidated'].includes(await el.getAttribute('data-kpi')));
  await frame.locator('[data-act=savekpis]').click();
  const totals=query=>queryApi(new URL(origin+'/api/v1/indicators'+query)).body.data.total;
  const verify=async (scope,attr,query)=>{
    const elements=scope.locator('[data-metric]['+attr+']');
    assert.equal(await elements.count(),4);
    for(const el of await elements.all()){
      const key=await el.getAttribute('data-metric');
      assert.equal(Number(await el.getAttribute(attr)),totals(query)[key],key+query);
    }
  };
  await verify(frame,'data-number','');
  await frame.locator('[data-act=filters]:visible').first().click();
  await frame.locator('#f-platform').selectOption('Meta Ads');
  await frame.locator('[data-act=apply]:visible').first().click();
  await frame.locator('.tags').getByText(/Meta Ads/).first().waitFor();
  await verify(frame,'data-number','?platform=Meta+Ads');
  await page.locator('nav a').first().click();
  await acceptNotice(page);
  await lang('en');
  await page.locator('#hub .cta').click();
  await acceptNotice(page);
  await page.getByRole('heading',{name:'Overview',exact:true}).waitFor();
  await lang('en');
  await sizes('hub-page');
  await verify(page,'data-raw','');
  await page.getByLabel('Platform',{exact:true}).selectOption('Meta Ads');
  await verify(page,'data-raw','?platform=Meta+Ads');
  await page.getByRole('button',{name:'Reuse',exact:true}).click();
  await page.getByRole('heading',{name:'Reuse the architecture'}).waitFor();
  await page.keyboard.press('Escape');
  await link('Português').click();
  await acceptNotice(page);
  await page.getByRole('heading',{name:'Visão geral'}).waitFor();
  await link('English').click();
  await acceptNotice(page);
  await page.locator('.rail-footer a').click();
  await acceptNotice(page);
  await lang('en');
  report.checks.push('Case and Hub language controls, four raw values against API for year and Meta Ads, contextual return');
  await page.context().setOffline(true);
  await page.goto(new URL('index.en.html',dist).href);
  await acceptNotice(page);
  await page.locator('#hub .cta').click();
  await acceptNotice(page);
  await page.getByRole('heading',{name:'Overview',exact:true}).waitFor();
  await page.goto(new URL('hub.en.html',dist).href);
  await acceptNotice(page);
  await page.getByRole('heading',{name:'Overview',exact:true}).waitFor();
  await page.goto(new URL('case.en.html',dist).href);
  await acceptNotice(frame);
  await frame.locator('#enter').click();
  await frame.locator('.heading h2').waitFor();
  assert.equal(await frame.locator('.heading h2').innerText(),'Overview');
  await page.goto(new URL('../docs/visual/index.html',import.meta.url).href);
  await lang('pt-BR');
  await link('English').click();
  await lang('en');
  await page.locator('select').selectOption('case');
  await page.locator('main.case').waitFor();
  assert.equal(await link('Download PNG').getAttribute('download'),'case.en.png');
  await link('Português').click();
  assert.equal(await link('Baixar PNG').getAttribute('download'),'case.pt.png');
  report.checks.push('Offline Hub and dashboard, catalog selection and localized PNG links');
  assert.deepEqual(report.errors,[]);
  console.log(report);
  await writeFile(new URL('../review/languages.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
} finally {console.log(report.errors);await browser.close();server.close()}
