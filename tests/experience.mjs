import {acceptNotice} from './notice-helper.mjs';
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import {makeServer, queryApi} from '../scripts/server.mjs';

const server = makeServer();
const browser = await chromium.launch({executablePath:process.env.BROWSER_PATH});
await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
const origin = 'http://127.0.0.1:' + server.address().port;
const base = origin + '/agentic-marketing-data-hub/';
const widths = [320,390,768,1024,1440];
const report = {browser:browser.version(), widths, errors:[], external:[], axe:{}};
const page = await browser.newPage({reducedMotion:'reduce'});
const review = new URL('../review/', import.meta.url);
const axe = await readFile(process.env.AXE_PATH ?? 'node_modules/axe-core/axe.min.js','utf8');
page.setDefaultTimeout(20000);
page.on('pageerror', error => report.errors.push(error.message));
page.on('console', msg => {if (msg.type()==='error') report.errors.push(msg.text())});
page.on('request', req => {
  if (/^https?:/.test(req.url()) && !req.url().startsWith(origin+'/')) report.external.push(req.url());
});
async function audit(name) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (!await page.evaluate(() => !!window.axe)) await page.addScriptTag({content:axe});
  report.axe[name] = await page.evaluate(async () => {
    const {violations,passes,incomplete} = await axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
    return {version:axe.version,passes:passes.length,manual:incomplete.map(v=>v.id),
      violations:violations.map(v=>({rule:v.id,count:v.nodes.length,example:v.nodes[0].target,reason:v.nodes[0].failureSummary}))};
  });
  console.log(name, JSON.stringify(report.axe[name].violations));
}
async function sizes(id) {
  for (const width of widths) {
    await page.setViewportSize({width,height:width>800?1000:844});
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1), id+' '+width);
    if (id==='portal' && [390,768,1440].includes(width)) {
      await page.evaluate(()=>Promise.all([...document.querySelectorAll('img[src]')].map(img=>{img.loading='eager';return img.decode()})));
      await page.screenshot({path:fileURLToPath(new URL('screenshots/portal-'+
        ({390:'mobile',768:'tablet',1440:'full'})[width]+'.png',review)),fullPage:true});
    }
    if ([390,1440].includes(width)) await audit(id+'-'+width);
  }
}
try {
  await page.goto(base);
  await audit('portal-notice');
  await acceptNotice(page);
  await page.keyboard.press('Shift+Tab');
  assert.equal(await page.locator(':focus').innerText(),'Ir para o dashboard');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').getAttribute('href'),'./case.html');
  await page.goto(base+'?review');
  await acceptNotice(page);
  await sizes('portal');
  assert.ok(await page.locator('img[src]').evaluateAll(imgs=>imgs.every(i=>i.naturalWidth>0)));
  await page.getByRole('button',{name:'Executive',exact:true}).focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('.switch [aria-pressed=true]').textContent(),'Movimento');
  assert.equal(await page.evaluate(()=>document.getAnimations().length),0);
  await page.locator('.zoom').focus();
  await page.keyboard.press('Enter');
  await page.getByRole('dialog').waitFor();
  await audit('portal-preview');
  await page.keyboard.press('Escape');
  assert.ok(await page.locator('.zoom:focus').count());
  const channels = page.getByRole('checkbox');
  for (let mask=0;mask<8;mask++) {
    for (let i=0;i<3;i++) await channels.nth(i).setChecked(!!(mask&(1<<i)));
    if (!mask) assert.match(await page.locator('output').innerText(),/Selecione/);
    else {
      const [sum,unique] = (await page.locator('output b').allTextContents()).map(n=>Number(n.replace('.','')));
      assert.ok(sum>=unique && unique>0);
      if (mask===7) {
        const leads = search => queryApi(new URL(origin+'/api/v1/indicators'+search)).body.data.total.leads;
        assert.equal(unique,leads(''));
        assert.equal(sum,['Google Ads','TikTok Ads','Meta Ads'].reduce((n,p)=>n+leads('?platform='+p),0));
      }
    }
  }
  await page.locator('#metodo summary').focus();
  await page.keyboard.press('Enter');
  assert.ok(await page.locator('details[open]').count());
  await page.locator('#theme').click();
  await page.reload();
  await acceptNotice(page);
  await page.locator('html.dark').waitFor();
  await audit('portal-dark');
  for (const a of await page.locator('a').all()) {
    const href=await a.getAttribute('href');
    if (href.startsWith('./')) assert.equal((await page.request.get(new URL(href,base).href)).status(),200);
    if (href.startsWith('#')) assert.equal(await page.locator(href).count(),1);
  }
  await page.goto(base+'developer/');
  await page.locator('.data-notice').waitFor();
  await audit('hub-notice');
  await acceptNotice(page);
  await page.locator('[data-metric]').first().waitFor();
  await sizes('developer');
  await page.getByRole('button',{name:'2º tri'}).click();
  assert.equal(await page.getByLabel('Data inicial').inputValue(),'2026-04-01');
  await page.getByRole('button',{name:'Ano',exact:true}).click();
  await page.getByRole('button',{name:'Usar tema escuro'}).click();
  await audit('developer-dark');
  await page.getByRole('button',{name:'Personalizar',exact:true}).focus();
  await page.keyboard.press('Enter');
  await page.getByRole('dialog').waitFor();
  await audit('preferences');
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({state:'hidden'});
  await page.waitForFunction(()=>document.activeElement.id==='preferences');
  await page.getByRole('button',{name:/^Filtrar mar/}).focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.getByLabel('Data inicial').inputValue(),'2026-03-01');
  assert.equal(await page.getByLabel('Data final').inputValue(),'2026-03-31');
  await page.getByRole('button',{name:'Limpar recorte'}).click();
  await page.getByRole('searchbox').fill('sem-campanha-xyz');
  await page.getByText('Nenhuma campanha encontrada').waitFor();
  await page.getByRole('button',{name:'Limpar busca'}).click();
  assert.equal(await page.getByRole('searchbox').inputValue(),'');
  await page.locator('th[aria-sort] button').click();
  assert.equal(await page.locator('th[aria-sort]').getAttribute('aria-sort'),'ascending');
  await page.getByRole('button',{name:'Próxima',exact:true}).click();
  await page.getByText('2 / 3',{exact:true}).waitFor();
  await page.setViewportSize({width:320,height:844});
  await page.locator('.table-scroll').focus();
  await page.keyboard.press('ArrowRight');
  await page.waitForFunction(()=>document.querySelector('.table-scroll').scrollLeft>0);
  await page.getByLabel('Data final').fill('2026-01-01');
  await page.getByText('Sem dados neste recorte').waitFor();
  await audit('empty-320');
  await page.goto(new URL('../dist/index.html',import.meta.url).href);
  await acceptNotice(page);
  await page.getByRole('link',{name:'Experimentar o Hub'}).click();
  await acceptNotice(page);
  await page.getByRole('heading',{name:'Visão geral'}).waitFor();
  assert.deepEqual(report.errors,[]);
  assert.deepEqual(report.external,[]);
} finally {
  await writeFile(new URL('experience.json',review),JSON.stringify(report,null,2)+'\n');
  await browser.close();
  server.close();
}
assert.ok(Object.values(report.axe).every(run=>!run.violations.length));
