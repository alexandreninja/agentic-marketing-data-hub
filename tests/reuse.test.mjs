import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {test} from 'node:test';
import {generate} from '../data/generate.mjs';
import {createExplorer, dateRange} from '../developer/analytics.mjs';
import {addRegistrations, submissions} from '../developer/registrations.mjs';
import {getSnapshot} from '../developer/source.mjs';
import {createQuery, queryApi} from '../scripts/server.mjs';

const root = new URL('../', import.meta.url);
const indicators = scope => new URL('http://localhost/api/v1/indicators?' + new URLSearchParams(scope));
const sample = {start: '2026-01-03', end: '2026-01-03', platform: 'Meta Ads'};
const triple = t => [t.leads, t.leadsLinked, t.leadsAdditional];

test('form submissions retain evidence and leave the reference snapshot intact', () => {
  const baseline = generate();
  const adapted = addRegistrations(baseline);
  assert.deepEqual(baseline, generate());
  assert.deepEqual(adapted, addRegistrations(generate()));
  assert.equal(adapted.conversions.length, baseline.conversions.length + 4);
  const [first, duplicate, tagged, conflict] = adapted.conversions.slice(-4);
  assert.deepEqual(first, duplicate);
  assert.equal(tagged.campaignRef, null);
  assert.equal(conflict.campaignRef, 'camp-2');
  assert.deepEqual(conflict.utm, first.utm);
  for (const patch of [{attendee: ''}, {referral: ''}, {referral: undefined}, {source: 'a/b'}, {ad: 'unknown'}]) {
    assert.throws(() => addRegistrations(baseline, [{...submissions[0], ...patch}]));
  }
});

test('two new pairs agree across the dashboard adapter, API and independent SQLite replay', () => {
  const baseline = generate();
  const adapted = addRegistrations(baseline);
  const reference = createExplorer(baseline);
  const display = createExplorer(adapted);
  const query = createQuery(adapted);
  for (const [scope, before, after] of [
    [dateRange, [748, 701, 47], [750, 702, 48]],
    [sample, [8, 4, 4], [10, 5, 5]],
    [{...dateRange, platform: 'Google Ads'}, [589, 457, 132], [589, 457, 132]],
  ]) {
    const original = reference.view(scope).total;
    const {total, series} = display.view(scope);
    const api = query(indicators(scope));
    assert.equal(api.status, 200);
    assert.deepEqual(api.body.data, {total, byMonth: series});
    assert.deepEqual(triple(original), before);
    assert.deepEqual(triple(total), after);
    assert.equal(total.spend, original.spend);
    if (scope.platform === 'Google Ads') assert.deepEqual(total, original);

    const script = 'import json,sys; from scripts.replay_sql import replay; print(json.dumps(replay(json.load(sys.stdin),*sys.argv[1:])))';
    const sql = spawnSync(process.env.PYTHON || 'python', ['-c', script, scope.start, scope.end,
      ...(scope.platform ? [scope.platform] : [])], {
      cwd: fileURLToPath(root), encoding: 'utf8', input: JSON.stringify(adapted),
    });
    assert.equal(sql.status, 0, sql.stderr || String(sql.error));
    for (const [key, value] of Object.entries(JSON.parse(sql.stdout))) assert.equal(total[key], value, key);
  }
});

test('built HTML and active API share the selected source', async () => {
  const page = await readFile(new URL('dist/developer/index.html', root), 'utf8');
  assert.match(page, /connect-src 'none'/);
  assert.doesNotMatch(page, /<script[^>]+src=/);
  const data = page.match(/<script id="synthetic-data" type="application\/json">([\s\S]*?)<\/script>/);
  assert.ok(data, 'Run npm run build');
  const embedded = JSON.parse(data[1]);
  assert.deepEqual(embedded, getSnapshot(), 'Rebuild after changing source.mjs');
  const display = createExplorer(embedded);
  for (const scope of [dateRange, sample]) {
    assert.deepEqual(display.view(scope).total, queryApi(indicators(scope)).body.data.total);
  }
});
