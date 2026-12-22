import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
const root=new URL('../',import.meta.url);
const story=JSON.parse(await readFile(new URL('portal/story.json',root)));
const report={browser:browser.version(),errors:[],checks:[]};
try {
  for(const width of [390,1440]) for(const lang of ['pt','en']){
    const mobile=width===390;
    const page=await browser.newPage({offline:true,hasTouch:mobile,isMobile:mobile,reducedMotion:'reduce',viewport:{width,height:mobile?844:960}});
    page.setDefaultTimeout(7000);
    page.on('pageerror',e=>report.errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error') report.errors.push(m.text())});
    page.on('request',r=>{if(/^https?:/.test(r.url()))report.errors.push(r.url())});
    const screen=async name=>page.screenshot({path:fileURLToPath(new URL('review/screenshots/'+name+'.png',root))});
    await page.goto(new URL('dist/index'+(lang==='en'?'.en':'')+'.html',root).href);
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.locator('.caution').textContent(),story[lang].warning);
    assert.equal(await page.locator('.contents a').count(),8);
    assert.equal(await page.locator('article').count(),8);
    if(lang==='pt' && mobile)await screen('opening-mobile');
    const go=async locator=>mobile?locator.tap():locator.press('Enter');
    await go(page.locator('.contents a').nth(2));
    await page.waitForURL('**#chapter-3');
    const link=page.locator('#chapter-3 .notes>button').first();
    await go(link);
    await page.locator('.definition:popover-open').waitFor();
    assert.equal(await page.locator('.definition:popover-open strong').innerText(),story[lang].glossary.pair.term);
    if(!mobile && lang==='pt')await screen('reading-note');
    if(mobile)await page.locator('.definition:popover-open button').tap();
    else await page.keyboard.press('Escape');
    await page.locator('.definition:popover-open').waitFor({state:'detached'});
    assert.ok(await link.evaluate(el=>el===document.activeElement));
    await go(page.locator('.diagram').first());
    await page.locator('dialog[open]').waitFor();
    await page.keyboard.press('Escape');
    await page.goto(new URL('#author',page.url()).href);
    const img=page.locator('footer .avatar img');
    await img.evaluate(i=>i.decode());
    assert.deepEqual(await img.evaluate(i=>[i.naturalWidth,i.naturalHeight,getComputedStyle(i.parentElement).borderRadius,getComputedStyle(i).objectFit]),[800,800,'50%','cover']);
    assert.equal(await page.evaluate(()=>document.getAnimations().length),0);
    if(lang==='pt' && !mobile)await screen('profile');
    await go(page.locator('#case .cta'));
    const frame=page.frameLocator('iframe');
    await frame.locator('#enter').waitFor();
    const notice=frame.locator('#intro .disclosure');
    const lines=notice.locator('strong > span');
    const [label,title]=await lines.allTextContents();
    const signal=lang==='pt'?'ATENÇÃO':'WARNING';
    assert.equal(label,'⚠️ '+signal+' ⚠️');
    const body=await notice.locator('.explanation').textContent();
    assert.equal(signal+' — '+title+'. '+body,story[lang].warning);
    await frame.locator('body').evaluate(()=>document.fonts.ready);
    const [first,second]=await lines.evaluateAll(nodes=>nodes.map(node=>{
      const style=getComputedStyle(node);
      return {size:parseFloat(style.fontSize),weight:style.fontWeight,align:style.textAlign,
        single:node.offsetHeight<=parseFloat(style.lineHeight)+1 && node.scrollWidth<=node.clientWidth+1};
    }));
    assert.ok(first.size>second.size);
    for(const line of [first,second]) assert.ok(line.single && line.align==='center' && line.weight==='700');
    assert.equal(await notice.evaluate(node=>getComputedStyle(node).textAlign),'left');
    if(lang==='pt') await screen(mobile?'welcome-mobile':'welcome');
    report.checks.push({lang,width,offline:true,chapters:8,notes:'open, close, restore focus',zoom:true,portrait:true,fullWarnings:true});
    await page.close();
  }
  assert.deepEqual(report.errors,[]);
  await writeFile(new URL('review/reading.json',root),JSON.stringify(report,null,2)+'\n');
} finally {console.log(report);await browser.close()}
