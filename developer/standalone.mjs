import {readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {build} from 'vite';

const root = new URL('../', import.meta.url);
const output = new URL('dist/developer/index.html', root);
const policy = '<meta http-equiv="Content-Security-Policy" content="' +
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; " +
  "img-src data:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'" +
  '">';
const notices = await Promise.all(['LICENSE.txt', 'THIRD-PARTY.txt'].map(name =>
  readFile(new URL(name, root), 'utf8')));
await build({configFile: fileURLToPath(new URL('developer/vite.config.mjs', root))});
const page = (await readFile(output, 'utf8'))
  .replace(/<meta charset="utf-8"\s*\/?>/i, meta => meta + policy)
  .replace('</head>', () => '<!--\n' + notices.join('\n').replaceAll('--', '—') + '\n-->\n</head>');
if (!page.includes(policy) || !page.includes('MIT License')) throw new Error('Missing policy or notices');
await writeFile(output, page);
