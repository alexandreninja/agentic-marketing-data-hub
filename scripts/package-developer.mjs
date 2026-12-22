import {readdir, readFile} from 'node:fs/promises';
import {strToU8, zipSync} from 'fflate';

const root = new URL('../', import.meta.url);
const readText = async name => (await readFile(new URL(name, root), 'utf8')).replace(/\r\n/g, '\n');
const archiveRoots = {
  developer: ['analytics.mjs','index.html','main.jsx','style.css','data-notice.css','notice-text.mjs','visuals.jsx','vite.config.mjs','locale.mjs',
    'source.mjs','registrations.mjs','standalone.mjs',
    'ui/LICENSE.txt','ui/button.tsx','ui/card.tsx','ui/checkbox.tsx','ui/dialog.tsx','ui/empty.tsx','ui/table.tsx','ui/utils.ts'],
  data: ['generate.mjs','model.mjs','metrics.sql','schema.sql'],
  connectors: ['README.md','README.en.md','dispatch.mjs','tools.json'],
  infra: ['README.md','README.en.md','bigquery.sql','cloud-run.template.yaml','firestore.template.json','storage.template.json'],
  scripts: ['server.mjs','replay_sql.py'],
  tests: ['model.test.mjs','reuse.test.mjs'],
  docs: ['API.md','API.en.md'],
};

export async function thirdPartyNotices() {
  const lock = JSON.parse(await readText('package-lock.json'));
  const licenses = ['# Agentic Marketing Data Hub · Third-party notices\n', '## shadcn/ui\n' + await readText('developer/ui/LICENSE.txt')];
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
  const guide = async file => (await readText('developer/'+file))
    .replaceAll('REUSE.en.md','README.en.md').replaceAll('REUSE.md','README.md')
    .replaceAll('TUTOR.en.md','AGENTS.en.md').replaceAll('TUTOR.md','AGENTS.md');
  const pkg = JSON.parse(await readText('package.json'));
  pkg.scripts = {
    build: 'node developer/standalone.mjs',
    dev: 'vite --config developer/vite.config.mjs',
    start: 'node scripts/server.mjs',
    test: 'node --test tests/model.test.mjs tests/reuse.test.mjs',
  };
  const files = {
    'README.md': await guide('REUSE.md'),
    'README.en.md': await guide('REUSE.en.md'),
    'AGENTS.md': await guide('TUTOR.md'),
    'AGENTS.en.md': await guide('TUTOR.en.md'),
    'scripts/routes.mjs': await readText('developer/routes.mjs'),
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
