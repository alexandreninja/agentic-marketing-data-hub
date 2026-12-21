import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {build} from 'vite';
import {generate} from '../data/generate.mjs';
import {makeModel} from '../data/model.mjs';
import {packageDeveloper, thirdPartyNotices} from './package-developer.mjs';

const root = new URL('../', import.meta.url);
const read = async file => (await readFile(new URL(file, root), 'utf8')).replace(/\r\n/g, '\n');
const assets = new URL('frontend/assets/', root);
const out = new URL('dist/', root);
await mkdir(out, {recursive: true});
async function face(name, weight, file) {
  const bytes = await readFile(new URL(file, assets));
  const format = file.endsWith('.otf') ? 'otf' : 'ttf';
  return `@font-face{font-family:"${name}";font-weight:${weight};font-display:swap;src:url(data:font/${format};base64,${bytes.toString('base64')})}`;
}

const mark = await readFile(new URL('sebrae.svg', assets));
const asset = 'data:image/svg+xml;base64,' + mark.toString('base64');
const snapshot = generate();
const snapshotJson = JSON.stringify(snapshot);
const src = await read('data/model.mjs');
const adapter = 'const dataset=JSON.parse(document.getElementById("synthetic-data").textContent);\n' +
  src.replace(/^export /gm, '') + '\n' + await read('frontend/demo.js');
const licenses = await Promise.all(['Figtree', 'Alegreya'].map(name =>
  read('frontend/assets/' + name + '-OFL.txt')));
const plugins = {
  THEME_STYLES: 'themes.css', THEME_ENGINE: 'themes.js', LEARNING_STYLES: 'learning.css',
  LEARNING: 'learning.js', COLUMN_STYLES: 'columns.css', COLUMNS: 'columns.js',
  EXPERIENCE: 'experience.js',
};
let html = await read('frontend/index.html');
for (const [key, file] of Object.entries(plugins)) {
  const source = await read('frontend/' + file);
  html = html.replace('/*' + key + '*/', () => source);
}
const fonts = await Promise.all([
  face('Figtree', 400, 'Figtree-Regular.ttf'),
  face('Figtree', 700, 'Figtree-Bold.ttf'),
  face('Alegreya Sans', 400, 'AlegreyaSans-Regular.ttf'),
  face('Campuni', 700, 'Campuni-Bold.otf'),
]);
const policy = '<meta http-equiv="Content-Security-Policy" content="' +
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; " +
  "img-src data:; font-src data:; media-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'" +
  '">';
const injectPolicy = markup => markup.replace(/<meta charset="utf-8"\s*\/?>/i, meta => meta + policy);
html = html
  .replace('/*ASSETS*/', () => fonts.join('\n'))
  .replaceAll('/*SEBRAE_MARK*/', () => asset)
  .replace('/*ADAPTER*/', () => adapter)
  .replace(/<meta charset="utf-8"\s*\/?>/i, meta => meta + policy)
  .replace('</head>', () => '<!--\n' + licenses.join('\n') +
    '\nSebrae and Campuni reproduced in this authorized portfolio case. See ASSET_NOTICE.md.\n--></head>')
  .replace('<script>', () => '<script id="synthetic-data" type="application/json">' +
    snapshotJson.replaceAll('<', '\\u003c') + '</script>\n<script>');
if (!html.includes(policy)) throw new Error('Required content security policy missing');
new Function(html.match(/<script>([\s\S]*?)<\/script>/)[1]);

const offlineName = 'agentic-marketing-data-hub.html';
const online = html.replace('</footer>', '<a href="../">Ver edições</a><a href="../' + offlineName +
  '" download>Baixar versão offline</a></footer>');
const configFile = new URL('developer/vite.config.mjs', root);
await build({configFile: fileURLToPath(configFile)});
const notices = await thirdPartyNotices();
const developer = injectPolicy(await read('dist/developer/index.html')).replace('</head>', () =>
  '<!--\n' + notices.replaceAll('--', '—') + '\n--></head>');
const developerHosted = developer.replace('</head>', '<meta name="editions-portal" content="available"></head>');
const inter = await readFile(new URL('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', root));
// Calculate every channel union from the original facts. The portal only switches views.
const model = makeModel(snapshot);
const channels = ['Meta Ads', 'Google Ads', 'TikTok Ads'].map(platform =>
  model.select({start:'2026-01-01', end:'2026-12-31', platform}).rows);
const counts = Array.from({length:8}, (_, mask) => {
  if (!mask) return null;
  const selection = channels.filter((_, index) => mask & (1 << index));
  return [selection.reduce((n, rows) => n + model.measure(rows).leads, 0),
    model.measure(selection.flat()).leads];
});
const preview = async name => 'data:image/png;base64,' +
  (await readFile(new URL('review/screenshots/' + name + '.png', root))).toString('base64');
const portal = injectPolicy(await read('developer/portal.html'))
  .replace('<!-- HUB -->', await read('docs/visual/hub.svg'))
  .replace('/* CHANNEL_COUNTS */', JSON.stringify(counts))
  .replace('PORTFOLIO_PREVIEW', await preview('executive'))
  .replace('DEVELOPER_PREVIEW', await preview('databuilder-light'))
  .replace('/* PORTAL_FONT */', () =>
  '@font-face{font-family:Inter;src:url(data:font/woff2;base64,' + inter.toString('base64') +
  ') format("woff2");font-weight:100 900;font-display:swap}');
await mkdir(new URL('portfolio/', out), {recursive: true});
const artifacts = {
  'index.html': portal, 'portfolio/index.html': online, [offlineName]: html,
  'developer/index.html': developerHosted, 'databuilder.html': developer,
  'databuilder-source.zip': await packageDeveloper(notices),
  'DEVELOPER-NOTICES.txt': notices,
  'synthetic.json': snapshotJson + '\n',
};
const manifest = {};
for (const [name, content] of Object.entries(artifacts)) {
  await writeFile(new URL(name, out), content);
  manifest[name] = digest(content);
}
await writeFile(new URL('.nojekyll', out), '');
await writeFile(new URL('manifest.json', out), JSON.stringify({seed: snapshot.seed, artifacts: manifest}, null, 2) + '\n');
console.log(manifest);
function digest(content) {
  return {bytes: typeof content === 'string' ? Buffer.byteLength(content) : content.byteLength,
    sha256: createHash('sha256').update(content).digest('hex')};
}
