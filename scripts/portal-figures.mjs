// Extract only live HTML and SVG from the same six scenes used by the PNG exporter.
// The checked-in snapshot lets a clean CI build run without a browser.
import {chromium} from 'playwright';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const library=new URL('../docs/visual/',import.meta.url);
const pages=['sheet','stack','architecture','engineering','agents','adapt'];
const output={sources:{},pt:{},en:{}};
for(const name of ['scenes.js','art.css']) {
  const source=(await readFile(new URL(name,library),'utf8')).replaceAll('\r\n','\n');
  output.sources[name]=createHash('sha256').update(source).digest('hex');
}
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
try {
  const page=await browser.newPage({offline:true,viewport:{width:1600,height:900}});
  for(const lang of ['pt','en']) for(const asset of pages){
    await page.goto(new URL('index.html?'+new URLSearchParams({lang,asset,export:1}),library).href);
    const scene=page.locator('main.'+asset);
    assert.equal(await scene.locator('img,script,iframe,canvas,[src],[href]').count(),0);
    output[lang][asset]=await scene.evaluate(node=>node.outerHTML);
  }
  // Preserve the original 1600 × 900 proportions without scaling a bitmap or a layer.
  // Styles for small screens use the library's original one-column arrangement.
  output.css=await page.evaluate(source=>{
    const sheet=new CSSStyleSheet();
    sheet.replaceSync(source);
    function fluid(rule) {
      return rule.replace(/(\d*\.?\d+)(px|vw|vh)\b/g,(token,n,unit)=>{
        if(unit==='vw')return n+'cqi';
        if(unit==='vh')return (n*9/16)+'cqi';
        return Number(n)<=1?token:(n/16)+'cqi';
      });
    }
    const styles=[];
    for(const rule of sheet.cssRules) {
      if(rule instanceof CSSMediaRule){
        if(rule.conditionText.includes('1100px')) {
          styles.push('@container (max-width: 560px) {',...[...rule.cssRules].map(r=>r.cssText.replaceAll('vw','cqi')),'}');
        }
      } else if(rule instanceof CSSStyleRule){
        styles.push(fluid(rule.cssText.replace(/^(:root|body) \{/,'main {')));
      }
    }
    return styles.join('\n');
  },await readFile(new URL('art.css',library),'utf8'));
  await writeFile(new URL('../portal/plates.json',import.meta.url),JSON.stringify(output,null,2)+'\n');
} finally {await browser.close()}
