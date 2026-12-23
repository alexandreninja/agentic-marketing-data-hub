// Run after npm run build. One screenshot serves both READMEs.
import {chromium} from 'playwright';
import {fileURLToPath} from 'node:url';

const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
try {
  const page=await browser.newPage({offline:true,reducedMotion:'reduce',viewport:{width:1530,height:900}});
  await page.goto(new URL('../dist/index.html',import.meta.url).href);
  const html=await page.evaluate(()=>document.querySelector('style').outerHTML+
    document.querySelector('.hub-stage').outerHTML);
  await page.goto('about:blank');
  await page.setContent('<!doctype html>'+html);
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('.hub-stage').screenshot({
    path:fileURLToPath(new URL('../review/screenshots/hub-identity.png',import.meta.url))
  });
} finally {
  await browser.close();
}
