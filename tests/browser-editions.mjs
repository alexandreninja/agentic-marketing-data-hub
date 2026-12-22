import {acceptNotice} from './notice-helper.mjs';
import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import {makeServer, queryApi} from '../scripts/server.mjs';

const review = new URL('../review/', import.meta.url);
const dist = new URL('../dist/', import.meta.url);
const screens = new URL('screenshots/', review);
await mkdir(screens, {recursive:true});
const chromiumPath = process.env.BROWSER_PATH || undefined;
const browser = await chromium.launch({executablePath: chromiumPath, args:['--disable-background-networking']});
const server = makeServer();
await new Promise((resolve, reject) => {server.once('error', reject); server.listen(0,'127.0.0.1',resolve);});
const origin = 'http://127.0.0.1:' + server.address().port;
const base = origin + '/agentic-marketing-data-hub/';
const errors = [];
const external = [];
const checks = [];
const metrics = ['spend','imp','leads','cplConsolidated','result','cpr'];
const viewport = {width:1440,height:1000};
const screenshots = path => fileURLToPath(new URL(path, screens));
function observe(page) {
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {if (message.type() === 'error') errors.push(message.text());});
  page.on('request', request => {
    if (/^https?:/.test(request.url()) && !request.url().startsWith(origin + '/')) external.push(request.url());
  });
}
async function noOverflow(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
    'Non-scroll container overflow at ' + JSON.stringify(page.viewportSize()));
}
const btn = (page, name) => page.getByRole('button', {name, exact:true});
const tiles = (page, attr) => page.locator('[data-metric][' + attr + ']').evaluateAll((elements, attr) =>
  Object.fromEntries(elements.map(el => [el.dataset.metric, el.getAttribute(attr) === '' ? null : Number(el.getAttribute(attr))])), attr);
const toPortal = async page => {await page.goto(base); await acceptNotice(page); await page.getByRole('heading',{name:'Da planilha à plataforma',level:1}).waitFor(); await page.getByText(/Dashboard Gerencial 2026/).first().waitFor();};

try {
  const portfolio = await browser.newPage({viewport, reducedMotion:'reduce', colorScheme:'light', acceptDownloads:true});
  const dev = await browser.newPage({viewport, reducedMotion:'reduce', acceptDownloads:true});
  portfolio.setDefaultTimeout(6000);
  dev.setDefaultTimeout(6000);
  observe(portfolio); observe(dev);
  await toPortal(portfolio);
  await portfolio.evaluate(() => document.fonts.ready);
  await portfolio.screenshot({path:screenshots('editions-portal.png')});
  await portfolio.getByRole('link',{name:'Explorar o dashboard'}).click();
  await acceptNotice(portfolio.frameLocator('iframe'));
  assert.match(await portfolio.title(),/Sebrae Rio/);
  await portfolio.frameLocator('iframe').locator('#enter').click();
  await portfolio.frameLocator('iframe').locator('.heading h2').waitFor();
  await portfolio.screenshot({path:screenshots('case-frame.png')});
  await portfolio.getByRole('link',{name:/Voltar ao portfólio/}).click();
  await portfolio.locator('#case').waitFor();
  await portfolio.goto(base+'portfolio/');
  await acceptNotice(portfolio);
  await portfolio.locator('#enter').click();
  await portfolio.locator('.heading h2').waitFor();
  assert.match(await portfolio.locator('.portfolio-purpose').innerText(), /Não oficial e não comercial/);
  await toPortal(dev);
  const zipLink = dev.getByRole('link',{name:/Código reutilizável/});
  const zipEvent = dev.waitForEvent('download');
  await zipLink.click();
  assert.equal((await zipEvent).suggestedFilename(), 'agentic-marketing-data-hub-source.zip');
  await dev.getByRole('link',{name:'Experimentar o Hub'}).click();
  await acceptNotice(dev);
  await dev.getByRole('heading',{name:'Visão geral'}).waitFor();
  await dev.evaluate(() => document.fonts.ready);
  await noOverflow(dev);
  // preview-languages.mjs captures both light themes together for the portal.
  checks.push('Portal: duas rotas em subcaminho Pages, pacote reutilizável e aviso não oficial no Portfolio');

  await portfolio.locator('[data-act=customize]').click();
  for (const el of await portfolio.locator('[data-kpi]').all()) {
    await el.setChecked(metrics.includes(await el.getAttribute('data-kpi')));
  }
  await portfolio.locator('[data-act=savekpis]').click();
  await btn(dev,'Personalizar').click();
  await dev.getByRole('dialog').getByRole('button',{name:'Indicadores',exact:true}).click();
  for (const name of ['Resultados Ads','CPR']) await dev.getByRole('checkbox',{name,exact:true}).click();
  await dev.keyboard.press('Escape');
  await dev.getByRole('dialog').waitFor({state:'hidden'});
  for (const [platform, objective] of [['',''],['Meta Ads',''],['Google Ads','Inscrições'],['TikTok Ads','Visualizações de vídeo']]) {
    if (platform) {
      await portfolio.locator('[data-act=filters]:visible').first().click();
      await portfolio.locator('#f-platform').selectOption(platform);
      await portfolio.locator('#f-objective').selectOption(objective);
      await portfolio.locator('[data-act=apply]:visible').first().click();
      await dev.getByLabel('Plataforma',{exact:true}).selectOption(platform);
      await dev.getByLabel('Objetivo',{exact:true}).selectOption(objective);
      await portfolio.waitForFunction(p => document.querySelector('.tags')?.textContent.includes(p), platform);
    }
    const params = new URLSearchParams();
    if (platform) params.set('platform',platform);
    if (objective) params.set('objective',objective);
    const {data:{total}} = queryApi(new URL('http://localhost/api/v1/indicators?' + params)).body;
    const expected = Object.fromEntries(metrics.map(key => [key,total[key]]));
    await portfolio.waitForFunction(raw => {
      const els=[...document.querySelectorAll('[data-metric][data-number]')];
      return els.length === Object.keys(raw).length && els.every(el =>
        (el.dataset.number === '' ? null : Number(el.dataset.number)) === raw[el.dataset.metric]);
    }, expected, {timeout:5000});
    assert.deepEqual(await tiles(portfolio,'data-number'),expected);
    assert.deepEqual(await tiles(dev,'data-raw'),expected);
  }
  checks.push('Seis valores brutos equivalentes no DOM de ambas as edições e na API em quatro recortes, incluindo CPR nulo');
  await btn(dev,'Limpar recorte').click();
  await dev.getByRole('button',{name:'Explorar Meta Ads',exact:true}).click();
  await btn(dev,'Mais filtros').click();
  const accountOptions = await dev.getByLabel('Conta',{exact:true}).locator('option').allTextContents();
  assert.ok(accountOptions.length > 1 && accountOptions.slice(1).every(value => value.includes('Meta Ads')));
  await btn(dev,'Mídia').click();
  assert.ok(await dev.getByText('Resultados por objetivo',{exact:true}).isVisible());
  await btn(dev,'Campanhas').click();
  await dev.getByRole('searchbox',{name:'Buscar campanha'}).fill('Mercado');
  await dev.locator('.campaign-link').first().click();
  await btn(dev,'Ver criativos').click();
  await dev.locator('.creative-card').first().click();
  await dev.getByText('utm_campaign',{exact:true}).waitFor();
  await dev.keyboard.press('Escape');
  await btn(dev,'Visão geral').click();
  await btn(dev,'Limpar recorte').click();
  await btn(dev,'Personalizar').click();
  await dev.getByRole('dialog').getByRole('button',{name:'Módulos',exact:true}).click();
  await dev.getByRole('checkbox',{name:'Evolução mensal'}).click();
  await dev.getByLabel('Nome do perfil').fill('Visão concentrada');
  await btn(dev,'Salvar perfil').click();
  await dev.keyboard.press('Escape');
  assert.equal(await dev.locator('.trend-panel').count(),0);
  await dev.reload();
  await acceptNotice(dev);
  assert.equal(await dev.locator('.trend-panel').count(),0);
  await btn(dev,'Personalizar').click();
  await btn(dev,'Restaurar padrão').click();
  await dev.keyboard.press('Escape');
  checks.push('Filtros dependentes, hierarquia, busca, criativos e UTMs, preferências persistentes');

  await btn(dev,'Guia').click();
  await btn(dev,'Próximo').click();
  await dev.getByRole('heading',{name:'Compare medidas compatíveis'}).waitFor();
  await dev.keyboard.press('Escape');
  const csvEvent = dev.waitForEvent('download');
  await btn(dev,'CSV').click();
  const csv = await csvEvent;
  assert.match(await readFile(await csv.path(),'utf8'), /^mes,investimento_centavos/);
  await btn(dev,'Usar tema escuro').click();
  assert.ok(await dev.locator('html.dark').count());
  await noOverflow(dev);
  await dev.screenshot({path:screenshots('databuilder-dark.png')});
  for (const width of [390,320]) {await dev.setViewportSize({width,height:844}); await noOverflow(dev);}
  await dev.setViewportSize({width:390,height:844});
  await dev.screenshot({path:screenshots('databuilder-mobile.png')});
  checks.push('Guia contextual, exportação, temas e responsividade em 1440, 390 e 320 px');

  const offline = await browser.newPage({offline:true, viewport, reducedMotion:'reduce'});
  observe(offline);
  await offline.goto(new URL('databuilder.html',dist).href);
  await acceptNotice(offline);
  await offline.getByRole('heading',{name:'Visão geral'}).waitFor();
  assert.equal((await tiles(offline,'data-raw')).spend,16482383);
  assert.equal(await offline.getByRole('link',{name:'Portfólio do autor'}).count(),0);
  checks.push('HTML autocontido do Hub em file:// com rede desligada');
  assert.deepEqual(errors,[]);
  assert.deepEqual(external,[]);
  console.log(checks);
} finally {
  await writeFile(new URL('browser-editions.json',review),JSON.stringify({browser:browser.version(),checks,errors,external},null,2)+'\n');
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
