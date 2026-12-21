import {chromium} from 'playwright';
import {writeFile, readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const root = new URL('../docs/visual/',import.meta.url);
const browser = await chromium.launch({executablePath:process.env.BROWSER_PATH});
try {
  const page = await browser.newPage({offline:true});
  const svg = await readFile(new URL('dashboard.svg',root),'utf8');
  await page.setContent('<style>body{margin:0}svg{width:100vw;display:block}</style>'+svg);
  for (const width of [16,32,48,180,192,512]) {
    await page.setViewportSize({width,height:width});
    const bytes=await page.screenshot({omitBackground:width!==180});
    const file=new URL('icon-'+width+'.png',root);
    assert.equal(bytes.readUInt32BE(16),width);
    assert.equal(bytes.readUInt32BE(20),width);
    if (process.argv.includes('--check')) assert.ok(bytes.equals(await readFile(file)),file.href);
    else await writeFile(file,bytes);
  }
} finally {await browser.close()}
