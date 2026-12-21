import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {generate, YEAR} from '../data/generate.mjs';
import {makeModel} from '../data/model.mjs';

const dataset = generate();
const model = makeModel(dataset);
const dims = ['type', 'initiative', 'platform', 'account', 'campaign', 'objective', 'funding'];
const routes = ['indicators', 'investment', 'campaigns', 'results', 'creatives', 'coverage', 'facets'];
const prefix = '/agentic-marketing-data-hub/';
const first = YEAR + '-01-01';
const last = YEAR + '-12-31';
const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= first && value <= last &&
  Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;

const coverage = {
  period: [first, last], spend: 'integer BRL cents', data: 'synthetic',
  partial: ['clicks: Meta Ads only', 'reach: single observation only'],
  denominator: ['CPR: objective-homogeneous results', 'CPL: distinct synthetic person and initiative'],
};
function group(rows, key) {
  const groups = new Map();
  for (const row of rows) {
    const label = key(row);
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(row);
  }
  return groups;
}
export function queryApi(url) {
  const route = url.pathname.split('/').at(-1);
  if (!routes.includes(route)) return {status: 404, body: {error: 'route_not_found'}};
  const p = url.searchParams;
  const allowed = new Set(['start', 'end', 'facet', 'limit', 'offset', ...dims]);
  const filters = Object.fromEntries(dims.map(key => [key, p.get(key) || '']));
  const start = p.get('start') ?? first;
  const end = p.get('end') ?? last;
  const limit = Number(p.get('limit') ?? 50);
  const offset = Number(p.get('offset') ?? 0);
  const facet = p.get('facet');
  if ([...p].some(([key, value]) => !allowed.has(key) || p.getAll(key).length !== 1 || !value) ||
    !validDate(start) || !validDate(end) || start > end ||
    !Number.isSafeInteger(limit) || limit < 1 || limit > 100 ||
    !Number.isSafeInteger(offset) || offset < 0 ||
    (route === 'facets' && !dims.includes(facet))) {
    return {status: 400, body: {error: 'invalid_query'}};
  }
  if (route === 'facets') {
    delete filters[facet];
    if (facet === 'platform') delete filters.account;
    if (facet === 'type') delete filters.initiative;
    if (['type', 'initiative', 'platform', 'account'].includes(facet)) delete filters.campaign;
  }
  const {list, rows} = model.select({start, end, ...filters});
  const ids = new Set(rows.map(row => row.id));
  const observed = list.filter(c => ids.has(c.id));
  const page = items => ({items: items.slice(offset, offset + limit), total: items.length, limit, offset});
  let data;
  switch (route) {
    case 'indicators':
      data = {total: model.measure(rows), byMonth: [...group(rows, f => f.date.slice(0, 7))]
        .sort(([a], [b]) => a.localeCompare(b)).map(([month, scope]) => ({month, ...model.measure(scope)}))};
      break;
    case 'investment':
      data = {total: model.measure(rows).spend, byCampaign: [...group(rows, f => f.id)]
        .map(([campaign, scope]) => ({campaign, spend: model.measure(scope).spend}))};
      break;
    case 'campaigns':
      data = page(observed);
      break;
    case 'results': {
      const campaigns = new Map(observed.map(c => [c.id, c]));
      data = page(rows.map(({id, adId, date, result}) => ({
        campaign: id, adId, date, result, objective: campaigns.get(id).objective,
      })));
      break;
    }
    case 'creatives':
      data = page(dataset.ads.filter(ad => ids.has(ad.campaignId)));
      break;
    case 'facets':
      data = [...new Set(observed.map(c => c[facet === 'campaign' ? 'id' : facet]))].sort();
      break;
    case 'coverage':
      data = coverage;
      break;
  }
  return {status: 200, body: {
    contract: 'marketing_demo_v1', seed: dataset.seed, scope: {start, end, filters},
    coverage: rows.length ? 'partial' : 'empty', data,
  }};
}

const staticFiles = new Map([
  ['favicon.svg', ['favicon.svg', 'image/svg+xml']],
  ...['favicon-16','favicon-32','favicon-48','icon-192','icon-512','apple-touch-icon',
    'thumbnail','thumbnail-en','hub-preview'].map(name => [name+'.png',[name+'.png','image/png']]),
  ...['index.en','case.en','dashboard.en','hub.en'].map(name => [name+'.html',[name+'.html','text/html; charset=utf-8']]),
  ['', ['index.html', 'text/html; charset=utf-8']],
  ['index.html', ['index.html', 'text/html; charset=utf-8']],
  ['case.html', ['case.html', 'text/html; charset=utf-8']],
  ['portfolio/', ['portfolio/index.html', 'text/html; charset=utf-8']],
  ['portfolio/index.html', ['portfolio/index.html', 'text/html; charset=utf-8']],
  ['developer/', ['developer/index.html', 'text/html; charset=utf-8']],
  ['developer/index.html', ['developer/index.html', 'text/html; charset=utf-8']],
  ['databuilder.html', ['databuilder.html', 'text/html; charset=utf-8']],
  ['databuilder-source.zip', ['databuilder-source.zip', 'application/zip']],
  ['DEVELOPER-NOTICES.txt', ['DEVELOPER-NOTICES.txt', 'text/plain; charset=utf-8']],
  ['agentic-marketing-data-hub.html', ['agentic-marketing-data-hub.html', 'text/html; charset=utf-8']],
  ['manifest.json', ['manifest.json', 'application/json']],
  ['synthetic.json', ['synthetic.json', 'application/json']],
]);
export function makeServer() {
  return createServer(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, {Allow: 'GET, HEAD'}).end();
      return;
    }
    const url = new URL(req.url, 'http://localhost');
    if (/^\/api\/v1\/[^/]+$/.test(url.pathname)) {
      const {status, body} = queryApi(url);
      res.writeHead(status, {'Content-Type': 'application/json; charset=utf-8'})
        .end(req.method === 'HEAD' ? undefined : JSON.stringify(body));
      return;
    }
    const pathname = url.pathname.startsWith(prefix) ? url.pathname.slice(prefix.length) : url.pathname.slice(1);
    if (pathname === 'developer' || pathname === 'portfolio') {
      res.writeHead(308, {Location: url.pathname + '/' + url.search}).end();
      return;
    }
    const entry = staticFiles.get(pathname);
    if (!entry) {
      res.writeHead(404).end();
      return;
    }
    try {
      const body = await readFile(new URL('../dist/' + entry[0], import.meta.url));
      res.writeHead(200, {'Content-Type': entry[1]}).end(req.method === 'HEAD' ? undefined : body);
    } catch {
      res.writeHead(503, {'Content-Type': 'text/plain; charset=utf-8'}).end('Run npm run build first.');
    }
  });
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const port = Number(process.env.PORT || 8787);
  makeServer().listen(port, process.env.BIND_ADDRESS || '127.0.0.1', () =>
    console.log('Demo local em http://127.0.0.1:' + port + prefix));
}
