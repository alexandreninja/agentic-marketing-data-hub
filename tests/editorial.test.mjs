import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {queryApi} from '../scripts/server.mjs';

const read = path => readFile(new URL('../'+path,import.meta.url));
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

test('Portfolio hosted and offline files match the published 986459c manifest', async () => {
  assert.equal(digest(await read('dist/portfolio/index.html')),
    'd4ded113871095ad83be86edbc9d60bdc76e5c98700fdf5268ba66ee8d34f252');
  assert.equal(digest(await read('dist/agentic-marketing-data-hub.html')),
    '379572cb656492f2ec1dd189dd195bcd874047a90c1e28c7aad38f338d545ff4');
});

test('portfolio narrative uses reproducible denominators, coverage and rounding', () => {
  const totals = params => queryApi(new URL('http://localhost/api/v1/indicators?' + new URLSearchParams(params))).body.data.total;
  assert.deepEqual(['Meta Ads','Google Ads','TikTok Ads'].map(platform=>totals({platform}).leads),[601,589,590]);
  const {leads,leadsLinked,leadsAdditional} = totals({});
  assert.deepEqual([leads,leadsLinked,leadsAdditional],[748,701,47]);
  const t = totals({objective:'Inscrições'});
  assert.deepEqual([t.spend,t.result,t.leads,t.cplLinkedInvestment,t.leadsLinked],[6559913,13796,452,5062167,430]);
  assert.deepEqual([t.cpr,t.cplConsolidated,t.cpl].map(Math.round),[475,14513,11772]);
  const zero = totals({campaign:'camp-2',start:'2026-02-18',end:'2026-02-18'});
  assert.deepEqual([zero.spend,zero.result,zero.leads,zero.cplConsolidated],[7889,16,0,null]);
});

test('all twelve bilingual illustrations match the PNG dimensions and hashes', async () => {
  const {files} = JSON.parse(await read('docs/visual/manifest.json'));
  assert.equal(Object.keys(files).length,24);
  for (const [name,entry] of Object.entries(files)) {
    const bytes = await read('docs/visual/'+name);
    assert.equal(digest(bytes),entry.sha256,name);
    assert.deepEqual([bytes.length,bytes.readUInt32BE(16),bytes.readUInt32BE(20)],
      [entry.bytes,entry.width,entry.height],name);
    assert.ok(files[name.replace('.pt.', '.en.')] && files[name.replace('.en.', '.pt.')]);
  }
});
