import {readdir, readFile} from 'node:fs/promises';
import {strToU8, zipSync} from 'fflate';

const root = new URL('../', import.meta.url);
const readText = async name => (await readFile(new URL(name, root), 'utf8')).replace(/\r\n/g, '\n');
const archiveRoots = {
  developer: ['analytics.mjs','index.html','main.jsx','style.css','visuals.jsx','vite.config.mjs',
    'ui/LICENSE.txt','ui/button.tsx','ui/card.tsx','ui/checkbox.tsx','ui/dialog.tsx','ui/empty.tsx','ui/table.tsx','ui/utils.ts'],
  data: ['generate.mjs','model.mjs','metrics.sql','schema.sql'],
  connectors: ['README.md','dispatch.mjs','tools.json'],
  infra: ['README.md','bigquery.sql','cloud-run.template.yaml','firestore.template.json','storage.template.json'],
  scripts: ['server.mjs','replay_sql.py'],
  tests: ['model.test.mjs'],
  docs: ['API.md'],
};

export async function thirdPartyNotices() {
  const lock = JSON.parse(await readText('package-lock.json'));
  const licenses = ['# DataBuilder · Third-party notices\n', '## shadcn/ui\n' + await readText('developer/ui/LICENSE.txt')];
  for (const [path, dependency] of Object.entries(lock.packages).sort(([a],[b]) => a.localeCompare(b,'en'))) {
    if (!path || dependency.dev || dependency.optional) continue;
    const directory = new URL(path + '/', root);
    const entries = (await readdir(directory)).filter(name => /^(license|licence|copying|notice)(\.|$)/i.test(name)).sort();
    const name = path.split('node_modules/').at(-1);
    const metadata = JSON.parse(await readText(path + '/package.json'));
    const texts = await Promise.all(entries.map(file => readText(path + '/' + file)));
    licenses.push('## ' + name + '@' + dependency.version + ' · ' + (metadata.license ?? 'see package') + '\n' + texts.join('\n'));
  }
  return licenses.join('\n') + '\n';
}

export async function packageDeveloper(notices) {
  const pkg = JSON.parse(await readText('package.json'));
  pkg.scripts = {
    build: 'vite build --config developer/vite.config.mjs',
    dev: 'vite --config developer/vite.config.mjs',
    start: 'node scripts/server.mjs',
    test: 'node --test tests/model.test.mjs',
  };
  const files = {
    'README.md': await readText('developer/REUSE.md'),
    'LICENSE.txt': await readText('LICENSE-DEVELOPER.txt'),
    'THIRD-PARTY.txt': notices,
    'package.json': JSON.stringify(pkg, null, 2) + '\n',
    'package-lock.json': await readText('package-lock.json'),
  };
  for (const [directory, names] of Object.entries(archiveRoots)) {
    for (const name of names) files[directory + '/' + name] = await readText(directory + '/' + name);
  }
  const entries = Object.fromEntries(Object.keys(files).sort().map(file => [file, strToU8(files[file])]));
  return zipSync(entries, {level: 6, mtime: new Date(2026, 0, 1)});
}
