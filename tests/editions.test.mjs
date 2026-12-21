import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {unzipSync, strFromU8} from 'fflate';
import {createExplorer, dateRange, setFacet} from '../developer/analytics.mjs';
import {queryApi} from '../scripts/server.mjs';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root));
const baseline = '76c1a60a4bdea865ad523e33163d6e738d25d30fa3e3900bc691427e4b7e83a9';
const bundled = ['portfolio/index.html', 'agentic-marketing-data-hub.html', 'dashboard.en.html',
  'developer/index.html', 'databuilder.html', 'hub.en.html'];
const bytes = await read('dist/synthetic.json');
const snapshot = JSON.parse(bytes);
const html = await Promise.all(bundled.map(async name => (await read('dist/' + name)).toString()));

test('both languages and both delivery modes embed the approved snapshot', () => {
  assert.equal(createHash('sha256').update(bytes).digest('hex'), baseline);
  for (const [index, artifact] of html.entries()) {
    const data = artifact.match(/<script id="synthetic-data" type="application\/json">([\s\S]*?)<\/script>/);
    assert.ok(data, bundled[index]);
    assert.deepEqual(JSON.parse(data[1]), snapshot, bundled[index]);
    assert.match(artifact, /connect-src 'none'/);
    assert.doesNotMatch(artifact, /<script[^>]+src=/);
  }
});

test('Developer view agrees with API for full, filtered, same-objective and empty recortes', () => {
  const explorer = createExplorer(snapshot);
  const cases = [
    dateRange,
    {...dateRange, platform: 'Meta Ads'},
    {...dateRange, platform: 'Google Ads', account: snapshot.campaigns.find(c => c.platform === 'Google Ads').account},
    {...dateRange, objective: snapshot.campaigns[0].objective, start:'2026-04-01', end:'2026-09-30'},
    {...dateRange, campaign: snapshot.campaigns[0].id},
    {...dateRange, platform: 'TikTok Ads', campaign:'does-not-exist'},
    {...dateRange, type: snapshot.campaigns[0].type, initiative: snapshot.campaigns[0].initiative},
  ];
  for (const scope of cases) {
    const query = new URLSearchParams(scope);
    const response = queryApi(new URL('http://localhost/api/v1/indicators?' + query));
    const display = explorer.view(scope);
    assert.equal(response.status, 200);
    assert.deepEqual(display.total, response.body.data.total, String(query));
    assert.deepEqual(display.series, response.body.data.byMonth, String(query));
    const groups = display.breakdown('platform');
    if (groups.length) assert.equal(groups.reduce((sum, group) => sum + group.metrics.spend, 0), display.total.spend);
  }
  assert.deepEqual(setFacet({...dateRange, account: 'A', campaign: 'B'}, 'platform', 'Meta Ads'),
    {...dateRange, platform: 'Meta Ads'});
});

test('Developer HTML and source zip exclude institutional assets and carry reuse notices', async () => {
  const forbidden = /sebrae|campuni|alegreyasans|figtree|cloudpages/i;
  for (const source of html.slice(3)) assert.doesNotMatch(source, forbidden);
  for (const asset of ['sebrae.svg', 'Campuni-Bold.otf', 'Figtree-Regular.ttf', 'AlegreyaSans-Regular.ttf']) {
    const b64 = (await read('frontend/assets/' + asset)).toString('base64').slice(0, 200);
    assert.ok(b64.length >= 200);
    assert.ok(html.slice(3).every(source => !source.includes(b64)), asset);
  }
  const zip = unzipSync(await read('dist/databuilder-source.zip'));
  for (const folder of ['','infra/','connectors/','docs/']) {
    const stem=folder+(folder==='docs/'?'API':'README');
    for(const lang of ['','.en']) assert.ok(zip[stem+lang+'.md'],stem+lang);
  }
  assert.match(strFromU8(zip['README.md']),/\(README\.en\.md\)/);
  assert.ok(Object.keys(zip).length > 20);
  for (const [path, contents] of Object.entries(zip)) {
    assert.doesNotMatch(path, /^(frontend|review)\/|portfolio\.html|\.(otf|ttf|jpeg|png|zip)$/i);
    assert.doesNotMatch(strFromU8(contents), forbidden, path);
  }
  assert.match(strFromU8(zip['LICENSE.txt']), /MIT License/);
  assert.match(strFromU8(zip['THIRD-PARTY.txt']), /shadcn\/ui/);
  assert.deepEqual(strFromU8(zip['data/model.mjs']), (await read('data/model.mjs')).toString().replace(/\r\n/g,'\n'));
});
