import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import {acceptNotice} from './notice-helper.mjs';

const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
const dist=new URL('../dist/',import.meta.url);
const errors=[];
const widths=[[1440,900],[820,1100],[540,720],[390,844],[360,740],[320,640],[844,390]];
const entries=[
  ['portal','index.html','index.en.html','.data-tag'],
  ['dashboard','agentic-marketing-data-hub.html','dashboard.en.html','#intro .notice-link'],
  ['hub','databuilder.html','hub.en.html','.edition-note'],
];
try {
  for(const [kind,pt,en,trigger] of entries) for(const english of [false,true]) {
    const page=await browser.newPage({offline:true,hasTouch:true,reducedMotion:'reduce'});
    page.setDefaultTimeout(5000);
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
    page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
    await page.goto(new URL(english?en:pt,dist).href);
    const modal=page.locator('.data-notice');
    await modal.waitFor();
    await page.evaluate(()=>document.fonts.ready);
    const id=kind+'-'+(english?'en':'pt');
    await page.locator('.notice-title:focus').waitFor();
    assert.equal(await page.getByRole('dialog').count(),1);
    assert.equal(await modal.locator('.notice-confirm').innerText(),english?'Got it, continue':'Entendi, continuar');
    assert.equal((await modal.innerText()).includes('Sebrae'),kind!=='hub');
    const heading=kind==='hub'?['Atenção: dados integralmente sintéticos','Warning: all data is synthetic']
      :['Atenção: dados integralmente fictícios','Warning: all data is fictional'];
    assert.equal(await modal.locator('.notice-title').textContent(),heading[Number(english)]);
    for(const [width,height] of widths) {
      await page.setViewportSize({width,height});
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      const issues=await modal.evaluate(d=>{
        const r=d.getBoundingClientRect();
        const title=d.querySelector('.notice-title');
        const icon=d.querySelector('.notice-icon');
        const copy=d.querySelector('.notice-copy');
        const button=d.querySelector('.notice-confirm');
        const centered=el=>{
          const b=el.getBoundingClientRect();
          return Math.abs(b.left+b.width/2-r.left-r.width/2)<1;
        };
        const line=parseFloat(getComputedStyle(title).lineHeight);
        const range=document.createRange();
        let largestGap=0;
        for (const {index} of copy.textContent.matchAll(/ /g)) {
          range.setStart(copy.firstChild,index);
          range.setEnd(copy.firstChild,index+1);
          largestGap=Math.max(largestGap,range.getBoundingClientRect().width);
        }
        return {
          overflow:d.scrollWidth>d.clientWidth+1 || r.top<0 || r.bottom>innerHeight+1 || r.left<0 || r.right>innerWidth+1,
          center:Math.abs(r.left+r.width/2-innerWidth/2)>1||Math.abs(r.top+r.height/2-innerHeight/2)>1,
          wrap:title.getBoundingClientRect().height>2*line+1,
          alignment:![icon,title,copy,button].every(centered)||getComputedStyle(copy).textAlign!=='justify',
          hierarchy:icon.getBoundingClientRect().bottom>=title.getBoundingClientRect().top || d.querySelectorAll('.notice-icon').length!==1,
          excessGap:largestGap>1.5*parseFloat(getComputedStyle(copy).fontSize),
          motion:d.getAnimations().length>0
        };
      });
      if(width===390 || width===1440 && !english || width===820 && english) {
        const device={390:'mobile',820:'tablet',1440:'desktop'}[width];
        await page.screenshot({path:fileURLToPath(new URL('../review/screenshots/notice-'+id+'-'+device+'.png',import.meta.url))});
      }
      if(Object.values(issues).some(Boolean))errors.push({id,width,...issues});
    }
    for(const key of ['Tab','Tab','Tab','Shift+Tab']) {
      await page.keyboard.press(key);
      assert.ok(await modal.locator(':focus').count(),id+' '+key);
    }
    await page.keyboard.press('Escape');
    await modal.waitFor({state:'hidden'});
    await page.setViewportSize({width:390,height:844});
    await page.locator(trigger).tap();
    await modal.locator('button:not(.notice-confirm)').tap();
    await modal.waitFor({state:'hidden'});
    await page.locator(trigger+':focus').waitFor();
    await page.keyboard.press('Enter');
    await modal.waitFor();
    await acceptNotice(page);
    if(kind==='dashboard') {
      await page.locator('#enter').click();
      await page.locator('.heading h2').waitFor();
      await page.locator('#theme').selectOption('dark');
      assert.equal(await modal.isVisible(),false);
      await page.locator('.demo .notice-link').click();
      await acceptNotice(page);
      await page.locator('.demo .notice-link:focus').waitFor();
    }
    console.log(id,errors);
    await page.close();
  }
  for(const [kind,pt,,trigger] of entries) {
    const page=await browser.newPage({offline:true,reducedMotion:'no-preference'});
    page.setDefaultTimeout(5000);
    await page.goto(new URL(pt,dist).href);
    await acceptNotice(page);
    await page.evaluate(()=>{
      const names=[];
      document.addEventListener('animationstart',event=>{
        if(event.target.matches('.data-notice')) names.push(event.animationName);
      });
      window.noticeAnimations=names;
    });
    await page.locator(trigger).click();
    await page.waitForFunction(()=>window.noticeAnimations.includes('notice-in'));
    await acceptNotice(page);
    assert.ok(await page.evaluate(()=>window.noticeAnimations.includes('notice-out')),kind);
    await page.close();
  }
  assert.deepEqual(errors,[]);
} finally {await browser.close()}
