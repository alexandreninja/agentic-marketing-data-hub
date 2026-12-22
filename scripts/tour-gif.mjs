// Optional export. The portal, tests and core build do not require gifenc.
import {chromium} from 'playwright';
import {createRequire} from 'node:module';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const lib=await readFile(process.env.GIFENC_PATH || require.resolve('gifenc/dist/gifenc.esm.js'));
const folder=new URL('../docs/visual/',import.meta.url);
const chrome=await chromium.launch({executablePath:process.env.BROWSER_PATH});
const manifest={};
try {
  const page=await chrome.newPage({offline:true});
  await page.goto(new URL('index.html?export=1',folder).href);
  for (const lang of ['pt','en']){
    const sources=['overview','objective','results'].map(scene=>scene+'.'+lang+'.png');
    const shots=await Promise.all(sources.map(async f=>'data:image/png;base64,'+(await readFile(new URL(f,folder))).toString('base64')));
    const result=await page.evaluate(async ({module,shots})=>{
      const {GIFEncoder,quantize,applyPalette}=await import(module);
      const gif=GIFEncoder();
      const canvas=document.createElement('canvas');
      const w=canvas.width=1024,h=canvas.height=576;
      const ctx=canvas.getContext('2d');
      ctx.imageSmoothingQuality='high';
      for(const shot of shots){
        const img=new Image();img.src=shot;await img.decode();
        ctx.drawImage(img,0,0,w,h);
        const {data}=ctx.getImageData(0,0,w,h);
        const palette=quantize(data,256);
        gif.writeFrame(applyPalette(data,palette),w,h,{palette,delay:5000,repeat:0});
      }
      gif.finish();
      const bytes=gif.bytes();
      const reader=new FileReader();
      const url=await new Promise(resolve=>{
        reader.onload=()=>resolve(reader.result);
        reader.readAsDataURL(new Blob([bytes],{type:'image/gif'}));
      });
      const decoder=new ImageDecoder({data:bytes,type:'image/gif'});
      await decoder.tracks.ready;
      const frames=decoder.tracks.selectedTrack.frameCount;
      const delays=[];
      for(let frameIndex=0;frameIndex<frames;frameIndex++){
        const {image}=await decoder.decode({frameIndex});
        delays.push(image.duration/1000);
        image.close();
      }
      decoder.close();
      return {url,delays};
    },{module:'data:text/javascript;base64,'+lib.toString('base64'),shots});
    assert.deepEqual(result.delays,[5000,5000,5000]);
    const bytes=Buffer.from(result.url.split(',')[1],'base64');
    const name='tour.'+lang+'.gif';
    assert.ok(bytes.length<1500000);
    manifest[name]={sources,ms:result.delays,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')};
    await writeFile(new URL(name,folder),bytes);
    console.log(name,bytes.length,result.delays);
  }
  await writeFile(new URL('tour.json',folder),JSON.stringify(manifest,null,2)+'\n');
} finally {await chrome.close()}
