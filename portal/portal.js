const $ = selector => document.querySelector(selector);
const en=document.documentElement.lang==='en';
const t=(pt,english)=>en?english:pt;
for(const a of document.querySelectorAll('.languages a')) {
  a.addEventListener('click',()=>{
    const section=sections.find(link=>link.hasAttribute('aria-current'));
    const keep=location.hash && section?.hash===location.hash;
    a.hash=keep ? location.hash : activeIndex>=0 ? pins[activeIndex].hash : location.hash;
  });
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function enter(element, from, duration=360) {
  if (reduced.matches || !element.animate) return;
  element.getAnimations().forEach(animation=>animation.cancel());
  element.animate([from,{opacity:1,transform:'none'}],{duration,easing:'cubic-bezier(.22,1,.36,1)'});
}
const menu = $('#menu');
const toggleMenu = open => menu.setAttribute('aria-expanded',String(open));
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click', e=>{
  if (!menu.contains(e.target) && e.target.closest('button')!==$('#theme')) toggleMenu(false);
});
document.addEventListener('keydown', e=>{
  if (e.key==='Escape' && menu.getAttribute('aria-expanded')==='true') {
    toggleMenu(false);
    menu.focus();
  }
});
$('main').addEventListener('focusin',()=>toggleMenu(false));
function theme(dark) {
  document.documentElement.classList.toggle('dark',dark);
  $('#theme').setAttribute('aria-label',dark?t('Usar tema claro','Use light theme'):t('Usar tema escuro','Use dark theme'));
}
try {theme(localStorage.getItem('portfolio.theme')==='dark')} catch {}
$('#theme').onclick = () => {
  const dark=!document.documentElement.classList.contains('dark');
  theme(dark);
  try {localStorage.setItem('portfolio.theme',dark?'dark':'light')} catch {}
};
const group = $('.switch');
const layouts = [...group.children];
const images = [...document.querySelectorAll('.expand img')];
let selected = 0;
function position() {
  const el = layouts[selected];
  group.style.setProperty('--x', el.offsetLeft+'px');
  group.style.setProperty('--width', el.offsetWidth+'px');
}
function choose(index, keyboard=false) {
  const next = (index+layouts.length)%layouts.length;
  if (keyboard) layouts[next].focus();
  layouts.forEach((button,i)=>{
    button.setAttribute('aria-pressed',String(next===i));
    images[i].hidden = i!==next;
  });
  if (selected!==next) enter(images[next],{transform:'translateX('+(index>selected?4:-4)+'%)',opacity:.18});
  selected=next;
  position();
}
layouts.forEach((el,i)=>el.onclick=()=>choose(i));
group.onkeydown = e=>{
  if (['ArrowLeft','ArrowRight'].includes(e.key)) {
    e.preventDefault();
    choose(selected+(e.key==='ArrowLeft'?-1:1),true);
  }
};
new ResizeObserver(position).observe(group);
const screen = $('.expand');
let start, swiped=false;
screen.onpointerdown = e=>{
  swiped=false;
  start=e.pointerType==='touch' && e.isPrimary?e.clientX:null;
};
screen.onpointercancel = ()=>{start=null};
screen.onpointerup = e=>{
  swiped=start!=null && Math.abs(start-e.clientX)>38;
  if (swiped) choose(selected+(start>e.clientX?1:-1));
  start=null;
};
screen.onclick = e=>{if(!swiped || !e.detail) enlarge(images[selected]); swiped=false};
const dialog = $('dialog');
const zoomImage=dialog.querySelector('img');
const zoomPlate=dialog.querySelector('.plate');
function drawPlate(button,host) {
  // Isolate the original catalogue selectors and SVG IDs from the story.
  const tree=host.shadowRoot || host.attachShadow({mode:'open'});
  tree.replaceChildren($('#plate-styles').content.cloneNode(true),button.querySelector('template').content.cloneNode(true));
}
function enlarge(source) {
  const diagram=source.hasAttribute('data-plate');
  $('#zoom-title').textContent=diagram?source.getAttribute('aria-label'):source.alt;
  zoomImage.hidden=diagram;
  zoomPlate.hidden=!diagram;
  if(diagram) drawPlate(source,zoomPlate);
  else {
    zoomImage.alt=source.alt;
    // Always open the full dashboard, even when picture selected a mobile detail.
    zoomImage.src=source.src;
  }
  dialog.showModal();
  $('dialog div').scrollTo(0,0);
}
$('.zoom').onclick=()=>enlarge(images[selected]);
$('.hub-preview').onclick=()=>enlarge($('.hub-preview img'));
$('dialog button').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog) dialog.close()};
const lab=$('.lab');
const out=$('output');
function compare() {
  const mask=[...lab.querySelectorAll(':checked')].reduce((s,el)=>s+Number(el.value),0);
  if (!mask) {
    out.textContent=t('Selecione pelo menos um canal para comparar.','Select at least one channel to compare.');
    return;
  }
  out.replaceChildren(...counts[mask].map((value,i)=>{
    const row=document.createElement('span');
    const amount=document.createElement('b');
    amount.textContent=value.toLocaleString(en?'en-US':'pt-BR');
    row.append(i?t('Pares distintos','Distinct pairs'):t('Soma dos canais','Channel sum'),amount);
    row.style.setProperty('--portion',100*value/counts[7][0]+'%');
    return row;
  }));
  enter(out,{opacity:.4,transform:'translateY(4px)'},240);
}
lab.onchange=compare;
compare();
for (const button of document.querySelectorAll('.diagram')) {
  drawPlate(button,button.querySelector('.plate'));
  button.onclick=()=>enlarge(button);
}
for (const note of document.querySelectorAll('.definition')) {
  const origin=note.previousElementSibling;
  note.addEventListener('toggle',e=>{
    if(e.newState==='open') note.querySelector('button').focus({preventScroll:true});
    else if(document.activeElement===document.body) origin.focus({preventScroll:true});
  });
}
const chapters=[...document.querySelectorAll('.contents a')];
const sections=[...document.querySelectorAll('nav>a')];
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries) if(entry.isIntersecting) {
    const node=entry.target;
    if(node.id==='hub' && !node.dataset.visited) {
      node.dataset.visited='yes';
      enter($('.hub-preview'),{transform:'translateY(24px) scale(.97)',opacity:.3},620);
    }
  }
},{rootMargin:'0px 0px -15% 0px'});
sections.forEach(a=>observer.observe($(a.hash)));
const footerObserver=new IntersectionObserver(([entry])=>{
  if (!entry.isIntersecting) return;
  footerObserver.disconnect();
  enter($('.author'),{opacity:.35,transform:'translateY(14px)'},540);
  enter($('footer .resources'),{opacity:.45,transform:'translateY(9px)'},680);
},{threshold:.25});
footerObserver.observe($('footer'));
// Only the eight chapter headings and their narrative paragraphs count.
// Cache the bottom of each rendered word. Empty space and figures cost no time.
const mast=$('.mast');
const rail=$('.timeline');
const pins=[...rail.querySelectorAll('.point')];
const articles=chapters.map(link=>$(link.hash));
const percent=$('.percent');
const remaining=$('.remaining');
const wordsPerMinute=200;
const minuteLabel=words=>Math.ceil(words/wordsPerMinute)+' min';
let wordEnds=[], targets=[], limit=0, offset=0, hubTop=0, activeIndex=-1;
let pending=false, dirty=true;

// The first screen of travel happens on approach. A direct #chapter-7 visit
// lands on the title and foundation, never an empty sticky screen.
function setupHubScene() {
  const scene=$('.hub-scene');
  if(!window.CSS?.supports('width:1cqw') || !CSS.supports('height:1svh') ||
     !CSS.supports('position:sticky') || !reduced.addEventListener) return;
  const stage=$('.hub-stage');
  const beats=[];
  const add=(selector,start,end,y=0,kind='fade')=>{
    beats.push({node:$(selector),start,end,y,kind});
  };
  add('.hub-sky',0,.24);
  add('.hub-stage',.08,.375,0,'edge');
  add('.hub-lockup span',.115,.29,28);
  add('.hub-lockup span+span',.17,.34,24);
  add('#scene-fundo-luminoso',.16,.54);
  add('#scene-base',.215,.36,16);
  ['inferior','central','superior'].forEach((name,i)=>
    add('#scene-camada-'+name,.25+i*.116,.42+i*.116,38+i*9));
  add('#scene-faixas',.54,.755);
  add('#scene-trajetos',.6,.83,0,'dash');
  add('#scene-fluxo',.55,.8,0,'trace');
  add('#scene-fluxo-brilho',.58,.81,0,'trace');
  for(let i=1;i<=3;i++) {
    add('#scene-barra-0'+i,.55+i*.032,.68+i*.032,0,'bar');
    add('#scene-ponto-verde-0'+i,.55+i*.034,.63+i*.034);
    add('#scene-ponto-violeta-0'+i,.704+i*.018,.795+i*.018);
  }
  const length=Math.ceil($('#scene-thread').getTotalLength());
  const index=$('.contents');
  let start,travel,last,entry,exit,sidebar;
  scene.classList.add('scrub');
  return {
    measure() {
      const box=scene.getBoundingClientRect();
      travel=box.height;
      entry=scrollY+box.top-offset;
      exit=entry+box.height;
      sidebar=getComputedStyle(index).position==='sticky' ? index.offsetHeight : 0;
      start=entry+13-stage.getBoundingClientRect().height;
      if(getComputedStyle(stage).position!=='sticky') travel=0;
    },
    draw(y) {
      // Let the index travel out with chapter 6, then return with chapter 7.
      // While covered it can return to its sticky position without a visible cut.
      let shift=0;
      if(sidebar && travel) {
        if(y<entry) shift=Math.min(0,entry-y-sidebar-40);
        else if(y>exit-innerHeight+offset) shift=Math.max(0,exit-y+40);
      }
      index.style.setProperty('--index-shift',shift+'px');
      const p=travel ? Math.min(1,Math.max(0,(y-start)/travel)) : 1;
      if(p===last) return;
      last=p;
      for(const beat of beats) {
        const {node,start,end,y,kind}=beat;
        const t=Math.min(1,Math.max(0,(p-start)/(end-start)));
        if(t===beat.previous) continue;
        beat.previous=t;
        // Sine in/out. Remove every transient property at rest so SVG
        // opacity, transforms, dash patterns and filters remain authoritative.
        if(t===1) {node.removeAttribute('style'); continue}
        const amount=(1-Math.cos(Math.PI*t))/2;
        const style=node.style;
        if(kind==='edge') {
          style.maskImage='linear-gradient(transparent,black '+(1-amount)*38+'%)';
          continue;
        }
        style.opacity=amount;
        if(y) style.transform='translateY('+y*(1-amount)+'px)';
        if(kind==='dash') style.strokeDashoffset=33*(1-amount);
        if(kind==='trace') {
          style.strokeDasharray=length;
          style.strokeDashoffset=length*(1-amount);
          style.opacity=Math.min(1,amount*5);
        }
        if(kind==='bar') style.transform='scaleY('+amount+')';
      }
    }
  };
}
const hubScene=setupHubScene();

function measureReading() {
  const root=document.documentElement;
  offset=Math.ceil(mast.getBoundingClientRect().height)+12;
  root.style.setProperty('--anchor',offset+'px');
  hubScene?.measure();
  limit=Math.max(1,root.scrollHeight-innerHeight);
  const top=node=>node.getBoundingClientRect().top+scrollY-offset;
  hubTop=top($('#hub'));
  targets=articles.map(article=>Math.max(0,Math.min(limit,top(article))));
  const range=document.createRange();
  wordEnds=[];
  for(const node of document.querySelectorAll('article>h2,article>p')) {
    const text=node.firstChild;
    for(const token of text.data.matchAll(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)) {
      range.setStart(text,token.index);
      range.setEnd(text,token.index+token[0].length);
      wordEnds.push(range.getBoundingClientRect().bottom+scrollY-offset);
    }
  }
  const total=$('.total');
  total.dataset.words=wordEnds.length;
  total.textContent=minuteLabel(wordEnds.length)+t(' de leitura',' read');
  $('.estimate').title=wordEnds.length+t(' palavras · ',' words · ')+wordsPerMinute+t(' palavras/min',' words/min');
  // Pins stay on their exact scroll fraction. Share nearby hit areas without
  // moving their visible centers, including the unusually short chapter 7.
  const width=rail.getBoundingClientRect().width;
  const x=targets.map(y=>y/limit*width);
  const boundaries=x.slice(1).map((v,i)=>(v+x[i])/2);
  for(let i=1;i<boundaries.length;i++) {
    boundaries[i]=Math.max(boundaries[i],boundaries[i-1]+24);
  }
  pins.forEach((pin,i)=>{
    const left=Math.max(0,x[i]-28,boundaries[i-1]??0);
    const right=Math.min(width,x[i]+28,boundaries[i]??width);
    // Fractions also resize correctly between the layout pass and ResizeObserver.
    pin.style.left=(100*left/width)+'%';
    pin.style.width=(100*(right-left)/width)+'%';
    pin.style.setProperty('--pin',(100*(x[i]-left)/(right-left))+'%');
    pin.style.setProperty('--tip',Math.max(0,Math.min(width-260,x[i]-130))-left+'px');
  });
  rail.classList.add('ready');
}
function markSection() {
  if(dirty){dirty=false;measureReading()}
  const y=Math.max(0,Math.min(scrollY,limit));
  hubScene?.draw(y);
  const progress=y>=limit-1?1:y/limit;
  const value=Math.floor(progress*100);
  $('.progress').style.transform='scaleX('+progress+')';
  if(percent.getAttribute('aria-valuenow')!==String(value)) {
    percent.setAttribute('aria-valuenow',value);
    percent.textContent=value+'%';
  }
  let low=0, high=wordEnds.length;
  while(low<high) {
    const middle=(low+high)>>1;
    if(wordEnds[middle]<=y) low=middle+1;
    else high=middle;
  }
  const words=value===100?0:wordEnds.length-low;
  if(remaining.dataset.words!==String(words)) {
    remaining.dataset.words=words;
    const duration=words>0 && words<wordsPerMinute?'< 1 min':minuteLabel(words);
    remaining.textContent=duration+t(words>0 && words<=wordsPerMinute?' restante':' restantes',' left');
  }
  const reached=targets.findLastIndex(top=>top<=y+1);
  const index=y>=hubTop-1?-1:reached;
  pins.forEach((pin,i)=>{
    pin.classList.toggle('reached',i<=reached);
    for(const link of [pin,chapters[i]]) {
      if(i===index && i!==activeIndex) link.setAttribute('aria-current','location');
      else if(i!==index && i===activeIndex) link.removeAttribute('aria-current');
    }
  });
  if(index!==activeIndex && index>=0) enter(pins[index].querySelector('.pin'),{opacity:.65,transform:'scale(.76)'},220);
  activeIndex=index;
  const active=sections.filter(a=>{
    const rect=$(a.hash).getBoundingClientRect();
    return rect.top<=offset+1 && rect.bottom>offset+1;
  }).at(-1) || (y>=hubTop-1?sections.at(-1):sections[0]);
  for(const a of sections) {
    if(a===active && !a.hasAttribute('aria-current')) a.setAttribute('aria-current','location');
    else if(a!==active) a.removeAttribute('aria-current');
  }
}
function schedule() {
  if(pending) return;
  pending=true;
  requestAnimationFrame(()=>{pending=false;markSection()});
}
function reflow() {dirty=true;schedule()}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',reflow);
reduced.addEventListener?.('change',reflow);
addEventListener('beforeprint',()=>hubScene?.draw(Infinity));
addEventListener('afterprint',reflow);
const geometry=new ResizeObserver(reflow);
for(const element of [mast,document.body,...articles]) geometry.observe(element);
document.fonts.ready.then(reflow);
for(const pin of pins) {
  pin.addEventListener('click',()=>pin.classList.add('dismissed'));
  pin.addEventListener('pointerenter',()=>pin.classList.remove('dismissed'));
  pin.addEventListener('focus',()=>pin.classList.remove('dismissed'));
}
document.addEventListener('keydown',event=>{
  if(event.key==='Escape') rail.querySelectorAll('.point:hover,.point:focus').forEach(pin=>pin.classList.add('dismissed'));
});
rail.addEventListener('keydown',event=>{
  const i=pins.indexOf(event.target);
  const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:pins.length-1}[event.key];
  if(i<0 || next===undefined) return;
  event.preventDefault();
  pins[Math.max(0,Math.min(next,pins.length-1))].focus({preventScroll:true});
});
const reveal=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries) if(isIntersecting) {
    enter(target,{opacity:.4,transform:'translateY(16px)'},480);
    reveal.unobserve(target);
  }
},{rootMargin:'0px 0px -4%'});
document.querySelectorAll('.diagram,.chapter-label').forEach(node=>reveal.observe(node));
markSection();
if (location.protocol==='file:') {
  $('[data-demo]').href='./developer/index.html'+(en?'?lang=en':'');
}
