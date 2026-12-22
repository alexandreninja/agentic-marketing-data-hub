import {acceptNotice} from './notice-helper.mjs';
// Pass the extracted daf82d1 artifact and a fresh output directory.
import {chromium} from 'playwright';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const [before,output]=process.argv.slice(2);
if(!before||!output) throw Error('Usage: node tests/timeline-evidence.mjs <baseline> <output>');
const dist=resolve('dist');
const digest=b=>createHash('sha256').update(b).digest('hex');
const manifest=async path=>JSON.parse(await readFile(join(path,'manifest.json'))).artifacts;
const reference=await manifest(before);
const current=await manifest(dist);
assert.equal(digest(await readFile(join(before,'index.html'))),reference['index.html'].sha256);
assert.deepEqual(Object.keys(current).sort(),Object.keys(reference).sort());
const changed=Object.keys(current).filter(k=>current[k].sha256!==reference[k].sha256);
assert.deepEqual(changed.sort(),['agentic-marketing-data-hub.html','dashboard.en.html','databuilder-source.zip',
  'databuilder.html','developer/index.html','hub.en.html','index.en.html','index.html','portfolio/index.html']);
await mkdir(join(output,'before'),{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
const file=path=>pathToFileURL(join(path,'index.html')).href;
const frames=page=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
const report={reference:'daf82d17255ad27a932167ee85e8f878e801a412',changed,matching:Object.keys(current).length-changed.length,shots:[]};
try {
  for(const [name,width,height] of [['desktop',1440,900],['tablet',820,1100],['mobile',390,844],['narrow',320,720]]) {
    for(const source of [before,dist]){
      const dir=source===before?join(output,'before'):output;
      const page=await browser.newPage({offline:true,reducedMotion:'reduce',viewport:{width,height}});
      await page.goto(file(source));
      if(source===dist) await acceptNotice(page);
      await page.evaluate(()=>document.fonts.ready);
      await page.locator('.contents a').nth(4).click();
      await page.mouse.move(1,height-2);
      await frames(page);
      await page.screenshot({path:join(dir,'timeline-'+name+'.png')});
      await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));
      await frames(page);
      const y=Math.floor(await page.locator('footer#autor').evaluate(el=>el.getBoundingClientRect().top));
      await page.screenshot({path:join(dir,'signature-'+name+'.png'),clip:{x:0,y,width,height:height-y}});
      await page.close();
    }
    report.shots.push({name,width,height});
  }
  const viewport={width:1280,height:800};
  const page=await browser.newPage({viewport,offline:true,recordVideo:{dir:output,size:viewport}});
  await page.goto(file(dist));
  await acceptNotice(page);
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(1200);
  await page.mouse.move(1120,450);
  // Scroll the live page at an eased pace and pause on each reading position.
  for(const chapter of [1,2,3,4,5,6,7,8]){
    await page.evaluate(n=>new Promise(done=>{
      const start=scrollY;
      const dy=document.querySelector('#chapter-'+n).getBoundingClientRect().top
        -parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      const initial=performance.now();
      function step(time) {
        const t=Math.max(0,Math.min(1,(time-initial)/1050));
        scrollTo({top:start+dy*(1-Math.cos(Math.PI*t))/2,behavior:'instant'});
        if(t<1)requestAnimationFrame(step);
        else done();
      }
      requestAnimationFrame(step);
    }),chapter);
    await page.waitForTimeout(540);
    assert.equal(await page.locator('.point[aria-current]').getAttribute('href'),'#chapter-'+chapter);
  }
  await page.locator('.point').nth(2).hover();
  await page.waitForTimeout(580);
  await page.locator('.point').nth(2).click();
  await page.waitForTimeout(1600);
  await page.mouse.move(1,480);
  await page.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'smooth'}));
  await page.waitForTimeout(2100);
  assert.equal(await page.locator('.percent').innerText(),'100%');
  const video=page.video();
  await page.close();
  const target=resolve(output,'timeline.webm');
  await video.saveAs(target);
  await video.delete();
  const player=await browser.newPage({viewport});
  await player.goto(pathToFileURL(target).href);
  report.video=await player.locator('video').evaluate(async v=>{
    v.muted=true;
    await v.play();
    await new Promise(done=>v.requestVideoFrameCallback(done));
    v.pause();
    return {width:v.videoWidth,height:v.videoHeight};
  });
  assert.deepEqual(report.video,viewport);
  for(const time of [5,10,17]){
    await player.locator('video').evaluate((v,at)=>new Promise(done=>{
      v.addEventListener('seeked',()=>done(),{once:true});
      v.currentTime=at;
    }),time);
    await player.screenshot({path:join(output,'frame-'+time+'.png')});
  }
  report.video.sha256=digest(await readFile(target));
  await writeFile(join(output,'capture.json'),JSON.stringify(report,null,2)+'\n');
  console.log(report);
} finally {await browser.close()}
