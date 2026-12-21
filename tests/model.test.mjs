import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {test} from 'node:test';
import {generate, DEFAULT_SEED} from '../data/generate.mjs';
import {makeModel} from '../data/model.mjs';
import {queryApi} from '../scripts/server.mjs';
import {dispatch} from '../connectors/dispatch.mjs';

const snapshot = generate();
const model = makeModel(snapshot);
const year = {start: '2026-01-01', end: '2026-12-31'};
const root = fileURLToPath(new URL('../', import.meta.url));

test('persisted seed reproduces an original catalog, ads and events', () => {
  assert.deepEqual(snapshot, generate(DEFAULT_SEED));
  assert.notDeepEqual(snapshot.facts, generate(DEFAULT_SEED + 1).facts);
  assert.throws(() => generate(0), RangeError);
  assert.equal(snapshot.campaigns.length, 24);
  assert.equal(snapshot.ads.length, 48);
  assert.equal(new Set(snapshot.facts.map(f => f.factId)).size, snapshot.facts.length);
  assert.ok(snapshot.conversions.length > 0);
  assert.ok(snapshot.conversions.some(e => !e.campaignRef));
  assert.ok(snapshot.conversions.length > new Set(snapshot.conversions.map(e => JSON.stringify(e))).size);
});

test('delivery, coverage, costs and incompatible results', () => {
  const total = model.measure(model.select(year).rows);
  const selected = model.select({...year, objective: 'Inscrições'});
  const sameType = model.measure(selected.rows);
  const meta = model.measure(model.select({...year, platform: 'Meta Ads'}).rows);
  assert.ok(snapshot.facts.every(f => f.spend > 0 && Number.isSafeInteger(f.spend) &&
    f.imp >= f.native && (f.clicks == null || f.native >= f.clicks) && f.imp >= f.result));
  assert.equal(total.result, null);
  assert.equal(total.cpr, null);
  assert.equal(total.clicks, null);
  assert.equal(total.reach, null);
  assert.equal(meta.cpc, meta.spend / meta.clicks);
  assert.equal(sameType.cpr, sameType.spend / sameType.result);
  assert.equal(total.cpl, total.cplLinkedInvestment / total.leadsLinked);
  assert.equal(total.cplConsolidated, total.cplConsolidatedInvestment / total.leads);
  assert.equal(total.leads, total.leadsLinked + total.leadsAdditional);
  assert.equal(total.cac, undefined);
  assert.ok(sameType.leads !== sameType.result);
});

test('union is recalculated and explicit conflicting attribution is rejected', () => {
  const whole = model.measure(model.select(year).rows).leads;
  const sum = ['Meta Ads', 'Google Ads', 'TikTok Ads'].reduce((total, platform) =>
    total + model.measure(model.select({...year, platform}).rows).leads, 0);
  assert.ok(sum > whole);
  const valid = snapshot.conversions.find(event => event.campaignRef);
  const row = snapshot.facts.find(fact => fact.factId === valid.factId);
  const candidate = makeModel({...snapshot, conversions: [valid, valid, {
    ...valid, person: 'conflicting', campaignRef: 'wrong-campaign',
  }, {...valid, person:'additional', campaignRef: null}]});
  assert.equal(candidate.measure([row]).leadsLinked, 1);
  assert.equal(candidate.measure([row]).leadsAdditional, 1);
  assert.equal(candidate.measure([]).spend, null);
  assert.equal(candidate.measure([]).leads, null);
});

test('all local API routes, dependent facets and validation', () => {
  const get = (route, query = '') => queryApi(new URL('http://localhost/api/v1/' + route + query));
  for (const route of ['indicators', 'investment', 'campaigns', 'results', 'creatives', 'coverage', 'facets']) {
    assert.equal(get(route, route === 'facets' ? '?facet=platform' : '').status, 200);
  }
  assert.equal(get('indicators', '?start=2026-02-30').status, 400);
  assert.equal(get('facets', '?facet=unknown').status, 400);
  assert.equal(get('results', '?offset=-1').status, 400);
  assert.equal(get('creatives', '?limit=101').status, 400);
  assert.equal(get('campaigns', '?offset=300').body.data.items.length, 0);
  assert.equal(get('campaigns', '?offset=300').body.data.total, 24);
  const accounts = get('facets', '?facet=account&platform=TikTok+Ads').body.data;
  assert.ok(accounts.length && accounts.every(x => x.includes('TikTok Ads')));
  const indicators = get('indicators').body.data;
  assert.equal(indicators.total.spend, indicators.byMonth.reduce((n, month) => n + month.spend, 0));
});

test('generic read-only tool routes use the same metrics contract', () => {
  const result = dispatch('marketing_indicators', {platform: 'Google Ads'});
  assert.equal(result.isError, false);
  assert.equal(JSON.parse(result.content[0].text).scope.filters.platform, 'Google Ads');
  assert.equal(dispatch('marketing_coverage').isError, false);
  assert.throws(() => dispatch('unknown'), /Unknown/);
  assert.throws(() => dispatch('marketing_coverage', {start: '2026-02-07'}), /arguments/);
});

test('independent SQLite replay matches totals and nullable metrics at five grains', () => {
  const scopes = [
    [...Object.values(year)],
    ['2026-04-08', '2026-06-28', 'Meta Ads'],
    ['2026-03-01', '2026-04-30', 'Google Ads', 'lead'],
    ['2026-03-01', '2026-11-30', 'TikTok Ads', 'video'],
    ['2026-01-01', '2026-01-01'],
  ];
  for (const [start, end, platform, objective] of scopes) {
    const script = 'import json,sys; from scripts.replay_sql import replay; print(json.dumps(replay(json.load(sys.stdin),*sys.argv[1:])))';
    const result = spawnSync(process.env.PYTHON || 'python', ['-c', script, start, end,
      ...[platform, objective].filter(Boolean)], {cwd:root, encoding:'utf8', input:JSON.stringify(snapshot)});
    assert.equal(result.status, 0, result.stderr || String(result.error));
    const rows = model.select({start, end, platform}).rows.filter(row =>
      !objective || snapshot.campaigns.find(c => c.id === row.id).objectiveKey === objective);
    const expected = model.measure(rows);
    for (const [name, value] of Object.entries(JSON.parse(result.stdout))) {
      assert.equal(value, expected[name], name + ' at ' + start);
    }
  }
});
