// Somente apresentação. Nenhuma seleção analítica pertence a este módulo.
const layouts=[
 ['executive','Executive','Menu lateral e leitura equilibrada'],
 ['movimento','Movimento','Navegação horizontal e blocos de cor'],
 ['atlantico','Atlântico','Gráfico central e indicadores em coluna']
];
const appearanceKey='amdh.'+('portfolio')+'.appearance.v1';
const appearance={layout:'executive',presenting:false};
try{
 const saved=JSON.parse(localStorage.getItem(appearanceKey)||'{}');
 if(layouts.some(([key])=>key===saved.layout))appearance.layout=saved.layout;
 appearance.presenting=saved.presenting===true;
}catch{}
const body=document.body;
const deck=$('deck');
const deckIcon=(paths)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths+'"/></svg>';
const expandIcon=deckIcon('M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5');
const playIcon=deckIcon('M3 4h18v13H3zM12 17v4m-4 0h8M10 8l5 2.5-5 2.5z');
deck.innerHTML='<img src="/*SEBRAE_MARK*/" alt="Sebrae"><div class="deckMove"><button id="priorArea" aria-label="Seção anterior">'+deckIcon('M15 5l-7 7 7 7')+'</button>'+
 '<select id="deckArea" aria-label="Seção em apresentação">'+navs.map(([id,name])=>'<option value="'+id+'">'+name+'</option>').join('')+'</select>'+
 '<button id="nextArea" aria-label="Próxima seção">'+deckIcon('M9 5l7 7-7 7')+'</button></div>'+
 '<div class="deckTools"><button id="showTools" aria-expanded="false">Controles</button><button id="deckStyle" title="Minha experiência" aria-label="Minha experiência">'+$('customExperience').querySelector('svg').outerHTML+'</button>'+
 '<button id="fullArea" aria-label="Tela cheia" title="Tela cheia">'+expandIcon+'</button><button id="leaveDeck" title="Sair da apresentação (Esc)">Sair<span> da apresentação</span></button></div>';
let fullRequested=false,openingControl=null;
function paintAppearance(){
 body.dataset.layout=appearance.layout;
 applyTheme();
 $('theme').value=S.theme;
}
function saveAppearance(){
 prefs(true);
 if(last)last.theme=S.theme;
 try{localStorage.setItem(appearanceKey,JSON.stringify(appearance))}catch{}
}
function syncPresentation(){
 const active=appearance.presenting&&signed;
 body.classList.toggle('presenting',active);
 deck.hidden=!active;
 if(!active)return;
 $('deckArea').value=S.page;
 $('deckArea').querySelector('[value="initiatives"]').textContent=S.perspective==='media'?'Plataformas':'Iniciativas';
 $('fullArea').hidden=!document.fullscreenEnabled||!!document.fullscreenElement;
}
function toolsVisible(on){
 body.classList.toggle('showTools',on);
 $('showTools').setAttribute('aria-expanded',String(on));
}
function exitOwnedFullscreen(){
 if(fullRequested&&document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{});
 fullRequested=false;
}
function endPresentationSession(){
 exitOwnedFullscreen();toolsVisible(false);
 body.classList.remove('presenting');deck.hidden=true;
}
async function requestScreen(){
 if(!document.fullscreenEnabled||document.fullscreenElement)return;
 try{
  fullRequested=true;
  await document.documentElement.requestFullscreen();
  if(!signed||!appearance.presenting)exitOwnedFullscreen();
 }catch{fullRequested=false}
 syncPresentation();
}
function setPresenting(active){
 const changed=appearance.presenting!==active;
 appearance.presenting=active;
 if(!active)exitOwnedFullscreen();
 if(changed)toolsVisible(false);
 syncPresentation();saveAppearance();
 if(active&&changed){
  requestScreen();
  $('deckArea').focus({preventScroll:true});
 }else if(changed){
  $('customExperience').focus({preventScroll:true});
 }
 if(changed)window.scrollTo(0,0);
}
document.addEventListener('fullscreenchange',()=>{
 if(!document.fullscreenElement&&fullRequested&&appearance.presenting){
  fullRequested=false;setPresenting(false);
 }
 syncPresentation();
});
function deckPage(key){
 if(!signed||!appearance.presenting||pendingKey){syncPresentation();return}
 const target=[...$('nav').querySelectorAll('button')].find(el=>el.dataset.val===key);
 if(target&&S.page!==key)target.click();
 syncPresentation();
}
function shiftArea(step){
 const index=navs.findIndex(([key])=>S.page===key);
 deckPage(navs[(index+step+navs.length)%navs.length][0]);
}
$('fullArea').onclick=requestScreen;
$('showTools').onclick=()=>toolsVisible(!body.classList.contains('showTools'));
$('leaveDeck').onclick=()=>setPresenting(false);
$('priorArea').onclick=()=>shiftArea(-1);
$('nextArea').onclick=()=>shiftArea(1);
$('deckArea').onchange=e=>deckPage(e.target.value);
document.addEventListener('keydown',e=>{
 if(!signed||!appearance.presenting||$('dialog').open||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 if(e.key==='Escape'){e.preventDefault();setPresenting(false);return}
 if(e.target.closest('input,select,textarea,button,[role="button"],[contenteditable],.tablescroll,.chartwrap,.rankList'))return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();shiftArea(e.key==='ArrowRight'?1:-1);
 }
});
function enterSection(main){
 if(appearance.presenting){
  motion(main,[{opacity:0,transform:'translateX(18px)'},{opacity:1,transform:'none'}],400);return;
 }
 if(appearance.layout==='executive'){rise(main,400);return}
 if(appearance.layout==='movimento'){
  motion(main.querySelector('.heading'),[{opacity:0,transform:'translate(-14px,6px)'},{opacity:1,transform:'none'}],320);
  main.querySelectorAll('.module,.groupcard,.creative').forEach((el,i)=>motion(el,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],320,Math.min(i,5)*38));
 }else motion(main,[{opacity:0},{opacity:1}],240);
}
function revealLayout(){
 const main=$('content');
 if(appearance.layout==='executive'){rise(main,320);return}
 if(appearance.layout==='movimento'){
  main.querySelectorAll('.kpi,.groupcard,.creative').forEach((el,i)=>motion(el,[
   {clipPath:'polygon(0 0,12% 0,0 100%,0 100%)',opacity:0},
   {clipPath:'polygon(0 0,112% 0,100% 100%,0 100%)',opacity:1}
  ],400,Math.min(i,6)*45));
 }else{
  motion(main.querySelector('.kpis'),[{opacity:0,transform:'translateX(-12px)'},{opacity:1,transform:'none'}],320);
  motion(main.querySelector('#chart'),[{opacity:0,transform:'scale(.987)'},{opacity:1,transform:'none'}],400);
 }
 enterSection(main);
}
// Miniaturas esquemáticas. Não recebem dados do dashboard.
function thumbnail(key){
 const rect=(x,y,w,h,c='paper',r=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="var(--thumb-'+c+')"/>';
 const line=(x,y,w,h)=>'<g transform="translate('+x+' '+y+') scale('+w/100+' '+h/40+')"><path d="M0 34L15 20 27 25 46 7 59 16 75 11 85 22 100 3V40H0Z" fill="var(--thumb-blue)" opacity=".14"/><path d="M0 34L15 20 27 25 46 7 59 16 75 11 85 22 100 3" fill="none" stroke="var(--thumb-blue)" stroke-width="2.5" vector-effect="non-scaling-stroke"/></g>';
 const bars=(x,y,w)=>[1,.78,.52,.32].map((k,i)=>rect(x,y+i*9,k*w,4,'blue',1)).join('');
 const header=rect(0,0,220,17,'navy',0)+rect(7,6,26,5,'white',1)+rect(183,6,27,5,'white',1);
 let art='';
 if(key==='executive'){
  art=header+rect(0,17,40,119,'paper',0)+[0,1,2,3,4,5].map(i=>rect(6,27+12*i,27,4,i?'line':'blue')).join('')+
   [0,1,2,3].map(i=>rect(46+42*i,37,39,29,i?'paper':'navy')+rect(51+42*i,49,20,5,i?'ink':'white')).join('')+
   rect(46,73,98,55)+line(54,81,80,37)+rect(149,73,64,55)+bars(156,85,49);
 }else if(key==='movimento'){
  art=header+rect(0,17,220,14,'paper',0)+[0,1,2,3,4].map(i=>rect(7+i*38,22,30,4,i?'line':'blue')).join('')+
   rect(7,40,78,41,'navy')+rect(13,56,39,9,'white')+'<path d="M58 75h18l2-8H60zm9-14h18l2-8H69z" fill="#e7f79e"/>'+
   ['mint','sky','lilac'].map((c,i)=>rect(89+i*42,40,40,41,c)+rect(94+i*42,57,26,6,'navy')).join('')+
   rect(7,86,105,44)+line(13,90,90,36)+rect(117,86,96,44)+bars(125,92,70);
 }else{
  art=rect(0,0,20,136,'navy',0)+rect(20,0,200,19,'paper',0)+[0,1,2,3,4,5].map(i=>rect(6,25+i*15,8,7,i?'sky':'white')).join('')+
   rect(27,36,49,76)+[0,1,2,3].map(i=>rect(33,43+i*19,29,5,i?'ink':'blue')).join('')+
   rect(81,36,132,76)+line(90,50,114,51)+rect(27,117,186,12);
 }
 return '<svg viewBox="0 0 220 136" aria-hidden="true">'+art+rect(key==='atlantico'?28:key==='executive'?47:8,key==='movimento'?33:25,42,key==='movimento'?3:5,'ink',1)+'</svg>';
}
function openExperience(e){
 if(!signed)return;
 openingControl=e.currentTarget;
 const tiles=layouts.map(([key,name,desc])=>'<label class="look"><input type="radio" name="look" value="'+key+'" '+(appearance.layout===key?'checked':'')+'>'+thumbnail(key)+'<strong>'+name+'</strong><span>'+desc+'</span></label>').join('');
 const lights=[['light','Claro','M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0'],['dark','Escuro','M21 14a9 9 0 0 1-11-11A9 9 0 1 0 21 14Z'],['system','Sistema','M3 4h18v13H3zM8 21h8m-4-4v4']];
 dialog('Minha experiência','<form id="chooseLook"><fieldset><legend>Layout</legend><div class="looks">'+tiles+'</div></fieldset>'+
  '<fieldset><legend>Iluminação</legend><div class="lights">'+lights.map(([id,name,path])=>'<label><input type="radio" name="light" value="'+id+'" '+(S.theme===id?'checked':'')+'>'+deckIcon(path)+name+'</label>').join('')+'</div></fieldset>'+
  '<label class="presentChoice">'+playIcon+'<span><b>Modo apresentação</b><small>Amplie o painel e navegue entre seções. Esc para sair.</small></span><input type="checkbox" name="presentation" '+(appearance.presenting?'checked':'')+'></label>'+
  '<div class="lookActions"><button type="button" class="plain" id="resetLook">Restaurar padrão</button><button type="button" class="btn" data-act="close">Cancelar</button><button type="submit" class="btn primary">Aplicar</button></div></form>');
 const form=$('chooseLook'),fields=form.elements;
 const preview=()=>form.classList.toggle('nightPreview',fields.light.value==='dark'||fields.light.value==='system'&&dark.matches);
 preview();form.onchange=preview;
 $('resetLook').onclick=()=>{fields.look.value='executive';fields.light.value='system';fields.presentation.checked=false;preview()};
 form.onsubmit=event=>{
  event.preventDefault();
  const changed=appearance.layout!==fields.look.value;
  if(S.tour>=0){S.tour=-1;renderTour()}
  const playing=fields.presentation.checked;
  const old=appearance.presenting,restoreRank=keepRankPosition();
  appearance.layout=fields.look.value;
  S.theme=fields.light.value;
  $('dialog').close();
  paintAppearance();setPresenting(playing);restoreRank();
  if(old===playing)openingControl.focus({preventScroll:true});
  if(changed||old!==playing)revealLayout();
 };
}
$('customExperience').onclick=openExperience;
$('deckStyle').onclick=openExperience;
$('theme').onchange=e=>{S.theme=e.target.value;paintAppearance();saveAppearance()};
dark.addEventListener?.('change',()=>{if(S.theme==='system')applyTheme()});
paintAppearance();
