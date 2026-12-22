import {acceptNotice} from '../tests/notice-helper.mjs';
// Export the approved interface directly. No overlays, compositing or resampling.
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import assert from 'node:assert/strict';

const output=process.argv[2];
const en=process.argv.includes('--en');
if (!output) throw new Error('Usage: node scripts/capture-dashboard.mjs <output-directory>');
await mkdir(output,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
const manifest={browser:browser.version(),files:{}};
try {
  for(const [width,height,scale] of [[1600,900,2.4],[390,844,3]]) {
    const page=await browser.newPage({offline:true,viewport:{width,height},deviceScaleFactor:scale,reducedMotion:'reduce'});
    await page.goto(new URL('../dist/'+(en?'dashboard.en.html':'agentic-marketing-data-hub.html'),import.meta.url).href);
    await acceptNotice(page);
    await page.locator('#enter').click();
    await page.locator('.heading h2').waitFor();
    for (const layout of ['executive','movimento','atlantico']) {
      await page.locator('#customExperience').click();
      await page.locator('.look').filter({has:page.locator('input[value="'+layout+'"]')}).click();
      await page.locator('.lights label').filter({has:page.locator('input[value=light]')}).click();
      await page.locator('#chooseLook [type=submit]').click();
      await page.locator('#dialog').waitFor({state:'hidden'});
      await page.waitForFunction(()=>!document.querySelector('#toast').textContent);
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('body').getAttribute('data-layout'),layout);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      await page.mouse.move(0,0);
      for (const mode of width===390?['mobile']:['4K','full']) {
        const file=layout+'-'+mode+'.png';
        const bytes=await page.screenshot({path:join(output,file),fullPage:mode==='full',animations:'disabled'});
        const size=[bytes.readUInt32BE(16),bytes.readUInt32BE(20)];
        if (mode!=='full') assert.deepEqual(size,[width*scale,height*scale]);
        manifest.files[file]={size,sha256:createHash('sha256').update(bytes).digest('hex')};
        console.log(file,size);
      }
    }
    await page.close();
  }
  await writeFile(join(output,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
} finally {await browser.close()}
