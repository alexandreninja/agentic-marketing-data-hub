const $ = selector => document.querySelector(selector);
const en=document.documentElement.lang==='en';
const t=(pt,english)=>en?english:pt;
for(const a of document.querySelectorAll('.languages a')) {
  a.addEventListener('click',()=>{a.hash=location.hash});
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
function enlarge(img) {
  $('#zoom-title').textContent=img.alt;
  $('dialog img').alt=img.alt;
  $('dialog img').src=img.src;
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
  button.onclick=()=>enlarge(button.querySelector('img'));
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
function markSection() {
  const line=innerHeight*.35;
  const current=chapters.filter(a=>$(a.hash).getBoundingClientRect().top<=line).at(-1);
  for(const a of chapters) {
    if(a===current) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
  $('.progress').style.setProperty('--progress',Math.min(1,Math.max(0,scrollY/(document.documentElement.scrollHeight-innerHeight))));
  const active=sections.filter(a=>{
    const rect=$(a.hash).getBoundingClientRect();
    return rect.top<=line && rect.bottom>=line;
  }).at(-1) || sections[0];
  for (const a of sections) {
    if (a===active) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
let pending=false;
addEventListener('scroll',()=>{
  if(pending) return;
  pending=true;
  requestAnimationFrame(()=>{markSection();pending=false});
},{passive:true});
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
