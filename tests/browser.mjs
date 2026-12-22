import {acceptNotice} from './notice-helper.mjs';
import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
import {makeServer} from '../scripts/server.mjs';

const local = fileURLToPath(new URL('../dist/agentic-marketing-data-hub.html', import.meta.url));
const url = pathToFileURL(local).href;
const directory = new URL('../review/', import.meta.url);
const screenshots = new URL('screenshots/', directory);
await mkdir(screenshots, {recursive: true});
const browser = await chromium.launch({
  executablePath: process.env.BROWSER_PATH || undefined,
  args: ['--disable-background-networking'],
});
const messages = [];
const outbound = [];
const checks = [];
const localServer = makeServer();
await new Promise((resolve, reject) => {
  localServer.once('error', reject);
  localServer.listen(0, '127.0.0.1', resolve);
});
const origin = 'http://127.0.0.1:' + localServer.address().port;
function observe(page) {
  page.on('request', request => {
    if (/^https?:/.test(request.url()) && !request.url().startsWith('http://127.0.0.1:')) {
      outbound.push(request.url());
    }
  });
  page.on('pageerror', error => messages.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') messages.push(message.text());
  });
}
async function check(label, run) {
  try {
    await run();
    checks.push(label);
  } catch (error) {
    throw new Error(label + ': ' + messages.join(' | '), {cause: error});
  }
}
const act = (page, action) => page.locator('[data-act="' + action + '"]:visible').first();
const openSection = (page, name) => page.locator('#nav [data-val="' + name + '"]').click();
const ready = page => page.locator('.heading h2').waitFor();
const values = page => page.locator('.kvalue').evaluateAll(els =>
  els.map(el => [el.dataset.metric, el.getAttribute('aria-label')]));
const noOverflow = page => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);

try {
  const page = await browser.newPage({viewport: {width: 1440, height: 960},
    reducedMotion: 'reduce', offline: true, colorScheme: 'dark'});
  page.setDefaultTimeout(4500);
  observe(page);
  await check('file://, rede offline, abertura sem senha e progresso simulado', async () => {
    await page.goto(url);
    await acceptNotice(page);
    assert.match(await page.title(), /Agentic Marketing Data Hub/);
    assert.equal(await page.locator('input[type=password]').count(), 0);
    await page.locator('#enter').click();
    await page.locator('#busy').waitFor();
    assert.match(await page.locator('#stage').innerText(), /Simulação local/);
    await ready(page);
    assert.equal(await page.locator('.heading h2').innerText(), 'Visão geral');
    assert.equal(await page.locator('.portfolio-note').innerText(), 'Demonstração de portfólio');
    await page.evaluate(() => document.fonts.ready);
  });
  const original = await values(page);
  assert.ok(original.length >= 4);
  await check('três layouts, três temas, indicadores invariantes e capturas', async () => {
    for (const layout of ['executive', 'movimento', 'atlantico']) {
      await page.locator('#customExperience').click();
      await page.locator('.look').filter({has: page.locator('input[value="' + layout + '"]')}).click();
      await page.locator('.lights label').filter({has: page.locator('input[value=light]')}).click();
      await page.locator('#chooseLook [type=submit]').click();
      await page.locator('#dialog').waitFor({state:'hidden'});
      assert.equal(await page.locator('body').getAttribute('data-layout'), layout);
      assert.deepEqual(await values(page), original);
      assert.ok(await noOverflow(page));
      await page.waitForFunction(() => !document.querySelector('#toast').textContent);
      await page.screenshot({path: fileURLToPath(new URL(layout + '.png', screenshots))});
      await page.locator('#theme').selectOption('dark');
      assert.match(await page.locator('body').getAttribute('class'), /dark/);
      await page.locator('#theme').selectOption('system');
      assert.match(await page.locator('body').getAttribute('class'), /dark/);
      await page.locator('#theme').selectOption('light');
      assert.doesNotMatch(await page.locator('body').getAttribute('class') || '', /dark/);
    }
  });
  await check('filtro dependente e hierarquia de mídia', async () => {
    await page.locator('[data-act=perspective][data-val=media]').click();
    await act(page, 'filters').click();
    await page.locator('#f-platform').selectOption('TikTok Ads');
    const accounts = await page.locator('#f-account option').allTextContents();
    assert.ok(accounts.slice(1).length && accounts.slice(1).every(account => account.includes('TikTok Ads')));
    await act(page, 'apply').click();
    assert.match(await page.locator('.tags').innerText(), /TikTok Ads/);
    assert.notDeepEqual(await values(page), original);
    await page.locator('.rankList [data-act=drill]').first().click();
    assert.ok(await page.locator('.crumb strong').innerText());
  });
  await check('campanhas, perfil de colunas, criativos e ampliação', async () => {
    await openSection(page, 'campaigns');
    await act(page, 'customcols').click();
    assert.ok(await page.locator('dialog input[type=checkbox]').count());
    await page.keyboard.press('Escape');
    await page.locator('[data-act=creativeCampaign]').first().click();
    const creative = page.locator('.mediaFrame img').first();
    await creative.waitFor();
    assert.match(await creative.getAttribute('src'), /^data:image/);
    await creative.click();
    await page.locator('dialog #zoom').waitFor();
    await page.keyboard.press('Escape');
  });
  await check('guia, reorganização e explicação de proveniência', async () => {
    await openSection(page, 'overview');
    await act(page, 'layout').click();
    await page.locator('dialog [data-module]').first().uncheck();
    await act(page, 'savelayout').click();
    assert.equal(await page.locator('[data-panel=trend]').count(), 0);
    await act(page, 'tour').click();
    assert.ok(await page.locator('#coach').innerText());
    await page.keyboard.press('Escape');
    await page.locator('.portfolio-note').click();
    assert.match(await page.locator('#dialog').innerText(), /integralmente sintéticos/);
    await page.keyboard.press('Escape');
  });
  await check('preferências por navegador e visualização móvel', async () => {
    await page.reload();
    await acceptNotice(page);
    await page.locator('#enter').click();
    await ready(page);
    assert.equal(await page.locator('body').getAttribute('data-layout'), 'atlantico');
    for (const width of [390, 320]) {
      await page.setViewportSize({width, height:844});
      assert.ok(await noOverflow(page));
    }
    await page.setViewportSize({width:390,height:844});
    await page.waitForFunction(() => !document.querySelector('#toast').textContent);
    await page.screenshot({path: fileURLToPath(new URL('atlantico-mobile.png', screenshots))});
  });
  await check('cancelamento e retomada em simulação lenta', async () => {
    await page.goto(url + '?scenario=slow');
    await acceptNotice(page);
    await page.locator('#enter').click();
    await act(page, 'abort').click();
    await page.locator('#enter').waitFor();
    await page.locator('#enter').click();
    await ready(page);
  });
  const hosted = await browser.newPage({acceptDownloads: true, reducedMotion: 'reduce'});
  observe(hosted);
  await check('build servido no subcaminho do Pages, download offline e API HTTP', async () => {
    await hosted.goto(origin + '/agentic-marketing-data-hub/portfolio/');
    await acceptNotice(hosted);
    await hosted.locator('#enter').click();
    await ready(hosted);
    const downloadEvent = hosted.waitForEvent('download');
    await hosted.locator('a[download]').click();
    assert.equal((await downloadEvent).suggestedFilename(), 'agentic-marketing-data-hub.html');
    const api = await hosted.request.get(origin + '/api/v1/indicators?platform=Meta%20Ads');
    assert.equal(api.status(), 200);
    assert.equal((await api.json()).contract, 'marketing_demo_v1');
    assert.equal((await hosted.request.post(origin + '/api/v1/indicators')).status(), 405);
  });
  assert.deepEqual(messages, []);
  assert.deepEqual(outbound, []);
  console.log(checks);
} finally {
  await writeFile(new URL('browser-results.json', directory), JSON.stringify({
    browser: browser.version(), checks, errors: messages, outbound,
  }, null, 2) + '\n');
  await browser.close();
  localServer.close();
}
