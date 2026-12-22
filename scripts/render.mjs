import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';

const root = new URL('../docs/visual/',import.meta.url);
const assets = ['cover','sheet','overview','objective','results','editions','architecture','measurement','medallion','engineering','stack',
  'agents','git','context','roadmap','social','thumbnail','case','adapt','evolution'];
const dimensions = {cover:[1600,600],social:[1280,640],thumbnail:[1200,630]};
const browser = await chromium.launch({executablePath:process.env.BROWSER_PATH,args:['--disable-gpu']});
const errors = [];
const manifest = {browser:browser.version(), deviceScaleFactor:1, mobile:[320,390], files:{}};
const page = await browser.newPage({deviceScaleFactor:1,offline:true,reducedMotion:'reduce'});
page.on('pageerror',e=>errors.push(e.message));
page.on('requestfailed',r=>errors.push(r.url()));
try {
  for (const asset of assets) for (const lang of ['pt','en']) {
    const file = asset+'.'+lang+'.png';
    const [width,height] = dimensions[asset] || [1600,900];
    for (const w of [width,...manifest.mobile]) {
      await page.setViewportSize({width:w,height:w===width?height:844});
      await page.goto(new URL('index.html?'+new URLSearchParams({asset,lang,export:'1'}),root).href);
      await page.evaluate(()=>document.fonts.ready);
      const diagnostics = await page.evaluate(async () => {
        await Promise.all([...document.images].map(image=>image.decode()));
        const failures=[];
        const heading=getComputedStyle(document.querySelector('h1')).fontFamily.split(',')[0];
        const main = document.querySelector('main');
        const jacket = main.matches('.cover,.social,.thumbnail');
        for (const family of [heading,'Figtree','Alegreya Sans']) {
          if (![...document.fonts].some(face=>face.family.replace(/['"]/g,'')===family && face.status==='loaded'))
            failures.push(family);
        }
        if (/portrait|monogram|perfil-2026/i.test(main.innerHTML)) failures.push('portrait or monogram');
        if (jacket) {
          const english = document.documentElement.lang==='en';
          if (main.querySelector('.byline strong')?.textContent!=='Alexandre Carvalho Ribeiro Costa' ||
              main.querySelector('.byline span')?.textContent!=='Marketing Analytics • Digital Analytics • MarTech • AI & Automation' ||
              main.querySelector('h1').textContent!==(english?'From spreadsheet to platform':'Da planilha à plataforma') ||
              !main.querySelector('figcaption span') || !main.querySelector('img[src*="executive"]'))
            failures.push('missing cover content');
        } else if (main.innerHTML.includes('Alexandre Carvalho')) failures.push('byline on dashboard artwork');
        if (document.documentElement.scrollWidth>innerWidth+1) failures.push('width');
        if (innerWidth>1100 && document.documentElement.scrollHeight>innerHeight+1) failures.push('height');
        if (document.querySelectorAll('h1').length!==1) failures.push('heading');
        const walker = document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT);
        for (let node=walker.nextNode();node;node=walker.nextNode()) {
          if (!node.textContent.trim()) continue;
          const range=document.createRange();
          range.selectNodeContents(node);
          const cell=node.parentElement.closest('article,section,main').getBoundingClientRect();
          for (const r of range.getClientRects()) {
            if (r.left<cell.left-2 || r.right>cell.right+2 || r.top<cell.top-3 || r.bottom>cell.bottom+3)
              failures.push(node.textContent);
          }
        }
        return failures;
      });
      assert.deepEqual(diagnostics,[],file+' @ '+w+' '+diagnostics);
      assert.deepEqual(errors,[]);
      if (w!==width) continue;
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      const bytes=await page.screenshot({animations:'disabled'});
      assert.equal(bytes.readUInt32BE(16),width);
      assert.equal(bytes.readUInt32BE(20),height);
      const path=new URL(file,root);
      if (process.argv.includes('--check')) assert.ok(bytes.equals(await readFile(path)),file+' changed');
      else await writeFile(path,bytes);
      manifest.files[file]={width,height,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')};
    }
  }
  if (process.argv.includes('--check')) {
    const saved=JSON.parse(await readFile(new URL('manifest.json',root),'utf8'));
    assert.deepEqual(saved.files,manifest.files);
  } else await writeFile(new URL('manifest.json',root),JSON.stringify(manifest,null,2)+'\n');
  console.log(assets.length*2+' PNGs · '+assets.length*4+' mobile layouts · '+browser.version());
} finally {
  await browser.close();
}
