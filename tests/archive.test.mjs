import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {posix} from 'node:path';
import {test} from 'node:test';
import {strFromU8, unzipSync} from 'fflate';

test('standalone guides, notices, routes and tests resolve inside the ZIP', async () => {
  const bytes = await readFile(new URL('../dist/databuilder-source.zip', import.meta.url));
  const files = unzipSync(bytes);
  const read = path => {
    assert.ok(Object.hasOwn(files, path), path);
    return strFromU8(files[path]);
  };
  for (const name of Object.keys(files)) {
    assert.doesNotMatch(name, /^(?:frontend|portal|review)\/|\.(?:webp|woff2?|gif|svg|jpe?g|png)$/i);
    if (!name.endsWith('.md')) continue;
    const guide = read(name);
    assert.doesNotMatch(guide, /(?:TUTOR|REUSE)(?:\.en)?\.md/);
    for (const [, link] of guide.matchAll(/\]\(([^)]+)\)/g)) {
      if (link.startsWith('http://127.0.0.1:8787/')) continue;
      read(posix.join(posix.dirname(name), link));
    }
  }
  for (const suffix of ['.md', '.en.md']) {
    const guide = read('README' + suffix);
    assert.ok(guide.includes('(AGENTS' + suffix + ')'));
    assert.match(guide, /LICENSE\.txt/);
    assert.match(guide, /THIRD-PARTY\.txt/);
    const tutor = read('AGENTS' + suffix);
    assert.ok(tutor.includes('(README' + suffix + ')'));
    assert.match(tutor, /SPEC\.md/);
    assert.match(tutor, /CHECKPOINT\.md/);
  }
  assert.doesNotMatch(read('scripts/routes.mjs'), /portfolio|case\.html|thumbnail/);
  assert.match(read('scripts/routes.mjs'), /developer\/index\.html/);
  assert.match(read('THIRD-PARTY.txt'), /SIL OPEN FONT LICENSE/i);
  assert.match(read('LICENSE.txt'), /Copyright \(c\) 2026 Alexandre Carvalho Ribeiro Costa/);
  const {scripts} = JSON.parse(read('package.json'));
  for (const command of Object.values(scripts)) {
    for (const path of command.split(' ').filter(arg => arg.endsWith('.mjs'))) read(path);
  }
});
