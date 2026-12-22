import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {unzipSync} from 'fflate';
import {queryApi} from '../scripts/server.mjs';

const read = path => readFile(new URL('../'+path,import.meta.url));
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

test('dashboard previews, social cards, icons and reusable package are distinct', async () => {
  const base = 'https://alexandreninja.github.io/agentic-marketing-data-hub/';
  const mark = (await read('dist/favicon.svg')).toString('base64');
  for (const [route,card,source] of [
    ['', 'thumbnail.png', 'docs/visual/thumbnail.pt.png'],
    ['index.en.html', 'thumbnail-en.png', 'docs/visual/thumbnail.en.png'],
    ['developer/', 'hub-preview.png', 'review/screenshots/databuilder-light.png']
  ]) {
    const page = (await read('dist/'+(route.endsWith('.html')?route:route+'index.html'))).toString();
    const image = await read('dist/'+card);
    assert.ok(image.equals(await read(source)));
    assert.ok(page.includes('href="'+base+route+'"'));
    assert.ok(page.includes('data:image/svg+xml;base64,'+mark));
    const photo = await read('portal/perfil-2026.png.webp');
    assert.equal(digest(photo),'2c74e58dafa06be8aecea2bd4a9183c748eac7da8b6233272366f47c929abc4a');
    const author = 'Alexandre Carvalho Ribeiro Costa';
    if (route !== 'developer/') {
      const footer = page.match(/<footer\b[^>]*id="autor"[^>]*>[\s\S]+?<\/footer>/)[0];
      const rest = page.replace(footer,'');
      assert.ok(footer.includes(author) && rest.split('</head>')[0].includes(author));
      assert.ok(!rest.match(/<header class="mast">[\s\S]*?<\/header>/)[0].includes(author));
      assert.ok(rest.split('<main>')[1].includes(author));
      assert.ok(footer.includes('data:image/webp;base64,'+photo.toString('base64')));
      assert.ok(!rest.includes(photo.toString('base64')));
      const tagline = 'Marketing Analytics • Digital Analytics • MarTech • AI & Automation';
      assert.ok(footer.replace(/<[^>]+>/g,'').replaceAll('&amp;', '&').includes(tagline));
      const readme = (await read(route ? 'README.en.md' : 'README.md')).toString();
      assert.ok(readme.includes(tagline));
      assert.ok(readme.includes(']('+base+route+'#author)') && footer.includes('id="author"'));
      assert.doesNotMatch(readme, /\]\(https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/[^)]*#author\)/);
      const {discovery} = JSON.parse(await read('portal/story.json'))[route?'en':'pt'].chapters[7];
      assert.ok(page.includes('href="#discovery"') && page.includes('id="discovery"'));
      for (const text of [discovery.bridge, ...discovery.paragraphs]) {
        assert.ok(readme.includes(text) && readme.indexOf(text) < readme.indexOf('databuilder-source.zip'));
        assert.ok(page.includes(text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')));
      }
      assert.deepEqual([...footer.matchAll(/<\/svg> ([^<]+)<\/a>/g)].map(m=>m[1]),['GitHub','LinkedIn']);
      const svg = (await read('frontend/assets/sebrae.svg')).toString().replaceAll('\r\n','\n');
      assert.ok(page.includes(Buffer.from(svg).toString('base64')));
    } else {
      assert.ok(!page.includes(photo.toString('base64')));
    }
    assert.ok(page.includes('hreflang="x-default"'));
    for (const [key,value] of Object.entries({'og:url':base+route,'og:image':base+card,
      'og:image:width':image.readUInt32BE(16),'og:image:height':image.readUInt32BE(20),
      'twitter:image':base+card,'twitter:card':'summary_large_image'})) {
      assert.ok(page.includes('"'+key+'" content="'+value+'"'),route+key);
    }
  }
  for (const size of [16,32,48,180,192,512]) {
    const path = size===180 ? 'apple-touch-icon' : (size<100?'favicon-':'icon-')+size;
    const icon = await read('dist/'+path+'.png');
    assert.deepEqual([icon.readUInt32BE(16),icon.readUInt32BE(20)],[size,size]);
  }
  for (const [name,bytes] of Object.entries(unzipSync(await read('dist/databuilder-source.zip')))) {
    assert.doesNotMatch(name,/avatar|portrait|monogram|thumbnail|portal/);
    const text = Buffer.from(bytes).toString();
    assert.ok(!text.includes(mark),name);
  }
});

test('both offline stories include six native scenes and four mobile dashboard details', async () => {
  const scenes=JSON.parse(await read('portal/plates.json'));
  for(const lang of ['pt','en']){
    const html=(await read(lang==='pt'?'dist/index.html':'dist/index.en.html')).toString();
    assert.equal((html.match(/data-plate=/g)||[]).length,6);
    for(const name of ['sheet','stack','architecture','engineering','agents','adapt']){
      const scene=scenes[lang][name];
      assert.ok(html.includes('<template>'+scene+'</template>'));
      assert.match(scene,/<h1>/);
      assert.doesNotMatch(scene,/<(img|script|iframe|canvas|image)\b|data:image/i);
      assert.ok(!html.includes((await read('docs/visual/'+name+'.'+lang+'.png')).toString('base64')));
    }
    assert.match(scenes[lang].engineering,/<svg\b/);
    for(const name of ['executive','movimento','atlantico','hub']){
      const png=await read('review/screenshots/compact-'+name+'-'+lang+'.png');
      assert.ok(html.includes('srcset="data:image/png;base64,'+png.toString('base64')+' 1040w"'));
    }
  }
});

test('Only notice markup and triggers change in the two published 986459c dashboards', async () => {
  const baseline = bytes => digest(bytes.toString()
    .replace(/<style id="notice-styles">[\s\S]*?<\/style>/,'')
    .replace(/<dialog class="data-notice"[\s\S]*?<\/script><\/body>/,'</body>')
    .replace(/<button type="button" class="notice-link" aria-haspopup="dialog" data-open-notice>Dados fictícios<\/button>/g,'Dados fictícios*')
    .replace('data-act="method">Demonstração de portfólio</button> · Dados fictícios*',
      'data-act="method">Demonstração de portfólio · Dados fictícios*</button>')
    .replace('não comercial</strong>\n<button class="btn primary" id="enter"',
      'não comercial</strong>\n<p>Os dados são integralmente sintéticos e não representam resultados institucionais.</p>\n<button class="btn primary" id="enter"'));
  assert.equal(baseline(await read('dist/portfolio/index.html')),
    'd4ded113871095ad83be86edbc9d60bdc76e5c98700fdf5268ba66ee8d34f252');
  assert.equal(baseline(await read('dist/agentic-marketing-data-hub.html')),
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

test('all twenty bilingual illustrations match the PNG dimensions and hashes', async () => {
  const {files} = JSON.parse(await read('docs/visual/manifest.json'));
  assert.equal(Object.keys(files).length,40);
  for (const [name,entry] of Object.entries(files)) {
    const bytes = await read('docs/visual/'+name);
    assert.equal(digest(bytes),entry.sha256,name);
    assert.deepEqual([bytes.length,bytes.readUInt32BE(16),bytes.readUInt32BE(20)],
      [entry.bytes,entry.width,entry.height],name);
    assert.ok(files[name.replace('.pt.', '.en.')] && files[name.replace('.en.', '.pt.')]);
  }
});

test('READMEs provide a three-step animation and matching stills in each language', async () => {
  const files = JSON.parse(await read('docs/visual/tour.json'));
  for (const lang of ['pt','en']) {
    const suffix = lang==='pt' ? '.md' : '.en.md';
    const article = (await read('README'+suffix)).toString();
    const walk = (await read('docs/tour'+suffix)).toString();
    const name = 'tour.'+lang+'.gif';
    assert.ok(article.includes('docs/visual/'+name) && article.includes('docs/tour'+suffix));
    assert.doesNotMatch(article,/Portfolio Edition|Developer Edition/);
    const gif = await read('docs/visual/'+name);
    assert.equal(digest(gif),files[name].sha256);
    assert.deepEqual([gif.length,gif.readUInt16LE(6),gif.readUInt16LE(8)],[files[name].bytes,1024,576]);
    assert.deepEqual(files[name].ms,[5000,5000,5000]);
    for(const file of files[name].sources) assert.ok(walk.includes('visual/'+file));
    for(const kind of ['NOTE','TIP','IMPORTANT']) assert.ok(article.includes('> [!'+kind+']'));
  }
});

test('Shared story, disclosures and original portrait stay in their authorized places', async () => {
  const story=JSON.parse(await read('portal/story.json'));
  const photo=(await read('portal/perfil-2026.png.webp')).toString('base64');
  const plain=markup=>markup.replace(/<[^>]*>/g,'').replaceAll('&amp;','&');
  for(const lang of ['pt','en']) {
    const {chapters,warning,glossary}=story[lang];
    const suffix=lang==='en'?'.en':'';
    const portal=(await read('dist/index'+suffix+'.html')).toString();
    const article=(await read('README'+suffix+'.md')).toString();
    assert.equal(chapters.length,8);
    assert.ok(article.includes('> [!WARNING]') && article.includes(warning));
    assert.ok(article.indexOf(warning)<article.indexOf('!['));
    function checkNotice(html) {
      const dialogs=html.match(/<dialog class="data-notice"[\s\S]*?<\/dialog>/g);
      assert.equal(dialogs.length,1);
      const [heading,description]=dialogs[0].split('</h2>');
      const [label,title]=lang==='en'?['WARNING','ALL DATA IS FICTIONAL']:['ATENÇÃO','DADOS INTEGRALMENTE FICTÍCIOS'];
      assert.equal(plain(heading).trim(),lang==='en'?'Warning: all data is fictional':'Atenção: dados integralmente fictícios');
      assert.equal(heading.match(/<svg /g).length,1);
      const body=plain(description.split('</p>')[0]).trim().replaceAll('\u00ad','');
      assert.equal(label+' — '+title+'. '+body,warning);
      assert.ok(!html.replace(dialogs[0],'').replaceAll('\u00ad','').includes(body));
      assert.ok(html.includes('data-open-notice'));
    }
    checkNotice(portal);
    assert.equal(portal.split(photo).length,2);
    assert.equal((portal.match(/<article [^>]*id="chapter-/g)||[]).length,8);
    let offset=0;
    for(const [i,c] of chapters.entries()) {
      const next=portal.indexOf('id="chapter-'+(i+1)+'">');
      assert.ok(next>offset && plain(portal.slice(next).split('</article>')[0]).includes(c.title));
      assert.ok(article.includes(c.title));
      for(const id of c.terms) assert.ok(glossary[id].definition && portal.includes('popovertarget="term-'+i+'-'+id+'"'));
      offset=next;
    }
    for(const file of lang==='en'?['dashboard.en.html']:['agentic-marketing-data-hub.html','portfolio/index.html']) {
      const dash=(await read('dist/'+file)).toString();
      checkNotice(dash);
      assert.ok(!dash.includes(photo));
    }
  }
});
