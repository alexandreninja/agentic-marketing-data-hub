const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const dark=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){document.body.classList.toggle('dark',S.theme==='dark'||S.theme==='system'&&dark.matches)}
function motion(el,frames,duration,delay=0){
 if(el?.animate&&!reduce.matches)return el.animate(frames,{duration,delay,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
}
function rise(el,t=400,d=0){return motion(el,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],t,d)}
function draw(root){
 root.querySelectorAll('.signal').forEach(p=>{const len=p.getTotalLength();if(len)motion(p,[{strokeDasharray:String(len),strokeDashoffset:String(len)},{strokeDasharray:String(len),strokeDashoffset:'0'}],820,100)});
 root.querySelectorAll('.fill,.riser').forEach((x,i)=>{const bar=x.matches('.fill');x.style.transformOrigin=bar?'left':'bottom';x.style.transformBox='fill-box';motion(x,[{transform:bar?'scaleX(0)':'scaleY(0)'},{transform:'none'}],600,Math.min(i,8)*44)});
 root.querySelectorAll('.dot,.chart [fill="url(#grad)"]').forEach((x,i)=>motion(x,[{opacity:0},{opacity:1}],240,Math.min(12,i)*34+180));
}
function count(el,i){
 const v=Number(el.dataset.number),span=el.firstElementChild,final=span.textContent,key=el.dataset.metric;
 if(!el.dataset.number||!Number.isFinite(v)||!v||reduce.matches||!['spend','native','imp','clicks','leads','result','reach'].includes(key))return;
 const start=performance.now()+i*54;
 function step(t){
   if(!el.isConnected)return;
   const f=Math.max(0,(t-start)/650);
   if(f>=1||reduce.matches){span.textContent=final;return}
   const current=Math.round(v*(1-Math.pow(1-f,3)));
   span.textContent=key==='spend'?sm(current):sn(current);requestAnimationFrame(step)
 }
 requestAnimationFrame(step)
}
function patch(id,html){const el=$(id);if(el._html!==html){el.innerHTML=html;el._html=html}}
let expanded='',mounted='',timerToast;
function notifyUser(msg){
 const el=$('toast');el.textContent='✓  '+msg;clearTimeout(timerToast);timerToast=setTimeout(()=>el.textContent='',2200);
}
function expandable(html,k){
 const label='Ampliar '+moduleLabels[k];
 return html.replace(/^(<[^>]+>)/,'$1<button class="magnify" data-act="expand" data-val="'+k+'" aria-expanded="false" aria-label="'+label+'" title="'+label+'"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8V3H8M12 3H17V8M17 12V17H12M8 17H3V12"/></svg></button>')
}
function keepRankPosition(){
 const anchors=[];
 for(const list of document.querySelectorAll('.rankList')){
  if(!list.scrollTop)continue;
  const first=[...list.children].find(row=>row.getBoundingClientRect().bottom>list.getBoundingClientRect().top+1);
  if(first)anchors.push([list,first]);
 }
 return ()=>{for(const [list,row] of anchors)list.scrollTop+=row.getBoundingClientRect().top-list.getBoundingClientRect().top};
}
function updateExpansion(){
 document.querySelectorAll('[data-panel]').forEach(el=>{
 const k=el.dataset.panel,open=k===expanded,button=el.querySelector('.magnify');el.classList.toggle('enlarged',open);
 button.setAttribute('aria-expanded',String(open));button.title=(open?'Recolher ':'Ampliar ')+moduleLabels[k];button.setAttribute('aria-label',button.title)
 })
}
function positions(){return new Map([...document.querySelectorAll('[data-panel]')].map(x=>[x.dataset.panel,x.getBoundingClientRect()]))}
function flip(before){for(const x of document.querySelectorAll('[data-panel]')){
 const r=before.get(x.dataset.panel),t=x.getBoundingClientRect();if(!r||!t.width)continue;
 if(r.left===t.left&&r.top===t.top&&r.width===t.width)continue;
 x.style.transformOrigin='left top';motion(x,[{transform:'translate('+(r.left-t.left)+'px,'+(r.top-t.top)+'px) scaleX('+r.width/t.width+')'},{transform:'none'}],320)
}}
function mount(h,focused){
 const main=$('content'),before=positions(),next=document.createElement('template'),page=mounted!==S.page;
 next.innerHTML=h+(view.note?'<p class="footnote">ⓘ '+esc(view.note)+'</p>':'');
 const previous=new Map([...main.querySelectorAll('[data-panel],.kpi,.tag,.gallery,.heading,.mini,.spotlight,.layoutactions,.chartwrap,.groups')].map(x=>[x._key,x]));
 let j=0;
 for(const x of next.content.querySelectorAll('[data-panel],.kpi,.tag,.gallery,.heading,.mini,.spotlight,.layoutactions,.chartwrap,.groups')){
   if(!next.content.contains(x))continue;
   const key=x.dataset.panel||x.classList[0]+(x.matches('.kpi')?j++:x.dataset.val||'');
   x._key=key;x._html=x.outerHTML;const old=previous.get(key);
   if(!page&&old?._html===x._html&&(key!=='gallery'||old._view===view)){x.replaceWith(old);continue}
   x._view=view;
   if(x.matches('.kpi,.tag,.heading,.groups,.spotlight'))x._new=true;
 }
 main.replaceChildren(next.content);mounted=S.page;updateExpansion();
 if(page)enterSection(main);else flip(before);
 main.querySelectorAll('.kpi,.heading,.tag,.groups,.spotlight').forEach((x,i)=>{if(!x._new)return;x._new=false;rise(x,400,i*38);const v=x.querySelector('.kvalue');if(v)count(v,i)});
 for(const x of main.querySelectorAll('.chartwrap,.track'))if(!x._drawn){x._drawn=true;draw(x)}
 if($('pieces')&&!$('pieces')._live)watchMedia();
 if(focused?.isConnected&&focused!==document.body&&focused!==document.activeElement)focused.focus({preventScroll:true});
 else if(focused?.id&&$(focused.id))$(focused.id).focus({preventScroll:true});
}
function spot(d){

 if(!S.campaign&&S.page!=='results')return '';
 const c=cs.find(x=>x.id===S.campaign);
 const indicators=['result','cpr','leads','leadsLinked','leadsAdditional','cpl','cplConsolidated'];
 return '<div class="spotlight">'+indicators.map(k=>'<div class="card"><span class="small">'+esc(indicatorName(k,d))+help(k,d)+'</span><b>'+fmt(k,d[k])+'</b>'+costStatus(k,d)+(k==='result'&&!demoMode&&d.resultLabel?'<span class="small">'+esc(resultDescription(d))+'</span>':'')+'</div>').join('')+'</div>'+(c?'<p class="footnote">'+esc(c.note||'')+'</p>':'');
}
function sourceDetails(){return '<p>'+esc(view.sources?.join(' · ')||'')+'</p>'+b('Conferir cobertura','coverage')+'<p id="coverageText" role="status"></p>'}
function nativeList(){
 if(!view.native?.length)return '';
 return '<section class="card panel nativeResults"><h3>Resultados por dia</h3>'+view.native.map(x=>'<p>'+esc(x)+'</p>').join('')+pager(view.nativeTotal,6,detailPage,'detail')+'</section>'
}
function pager(size,n,p,prefix=''){
 return size>n?'<div class="pagination"><button class="btn" data-act="'+prefix+'prevpage" '+(!p?'disabled':'')+'>Anterior</button><span>'+(p+1)+' / '+Math.ceil(size/n)+'</span><button class="btn" data-act="'+prefix+'nextpage" '+((p+1)*n>=size?'disabled':'')+'>Próxima</button></div>':''
}
let pendingKey='',signed=false,view={},last,loaded='',version=0,flight,loadingTimer,detailPage=0;
const spin='<span class="loading" aria-hidden="true"><i></i><i></i><i></i></span>';
const scopeKey=()=>JSON.stringify([S.start,S.end,...keys.map(k=>S[k]),S.page==='creatives'?['gallery',S.p]:S.page==='results'?['results',detailPage]:null]);
function release(){
 clearTimeout(loadingTimer);
 pendingKey='';
 $('access').inert=false;
 $('busy').hidden=true;
 $('pending').replaceChildren();
 $('content').inert=false;
 $('content').removeAttribute('aria-busy');
}
function resetDemo(){
 endPresentationSession();
 ++version;
 flight?.abort();
 disposeMedia();
 release();
 signed=false;
 loaded=mounted=expanded='';
 view={};
 last=draft=null;
 detailPage=0;
 if($('dialog').open)$('dialog').close();
 tourOrigin=null;
 tour=[];
 for(const id of ['content','dialog-body','coach','filters','toast','status'])$(id).replaceChildren();
 clear();
 S.page='overview';
 S.tour=-1;
 S.filters=false;
 $('app').hidden=true;
 $('access').hidden=false;
 $('enter').focus();
}
function feedback(msg,done,total,first,error=false){
 const pct=total?Math.floor(100*done/total):null;
 const meter=error?'':pct==null?spin:'<progress max="100" value="'+pct+'" aria-label="Progresso"></progress><b>'+pct+'%</b>';
 const controls=(error?b('Tentar novamente','retry'):'')+b(first&&error?'Voltar à apresentação':'Cancelar','abort');
 if(first){$('access').inert=true;$('busy').hidden=false;$('stage').textContent=msg;$('loadStatus').textContent=msg;$('meter').innerHTML=meter;patch('loadActions',controls);if(!error&&!$('loadActions').contains(document.activeElement))$('loadActions').querySelector('button').focus()}
 else{$('pending').innerHTML='<div class="feedback">'+(error?'⚠':meter)+'<span>'+esc(msg)+' Exibindo a seleção anterior, de '+last.start.split('-').reverse().join('/')+' a '+last.end.split('-').reverse().join('/')+'.</span>'+controls+'</div>'}
}
function waitMessage(){
 return 'Não foi possível concluir a simulação. Tente novamente.';
}
async function refresh(){
 pendingKey=scopeKey();
 const id=++version,first=!last;
 flight?.abort();
 flight=new AbortController();
 let state=['Preparando a demonstração…'];
 const progress=(...args)=>{
   if(id!==version)return;
   state=args;
   if(!$('busy').hidden||$('pending').children.length)feedback(...state,first);
 };
 if(!first){
   $('content').inert=true;
   $('content').setAttribute('aria-busy','true');
   $('filters').replaceChildren();
 }
 clearTimeout(loadingTimer);
 loadingTimer=setTimeout(()=>{if(id===version)feedback(...state,first)},145);
 try{
   const key=scopeKey();
   const result=await fetchView(structuredClone(S),progress,flight.signal,first);
   if(id!==version||key!==scopeKey())return;
   view=result;
   loaded=key;
   signed=true;
   release();
   $('access').hidden=true;
   $('app').hidden=false;
   render();
   if(first){rise($('app'),600);$('content').focus({preventScroll:true})}
   notifyUser(first?'Demonstração pronta':'Seleção atualizada');
 }catch(e){
   if(id!==version)return;
   clearTimeout(loadingTimer);
   feedback(waitMessage(),null,null,first,true);
 }
}
function boot(){
 applyTheme();
 rise($('intro'),600);
 rise(document.querySelector('.hero h1'),740);
 draw($('access'));
 $('enter').onclick=()=>refresh();
 $('logout').onclick=resetDemo;
 $('dialog').addEventListener('close',()=>{$('dialog-body').replaceChildren()});
}
function extraAction(a,v,el){
 if(a==='abort'){
   if(!last){resetDemo();return true}
   ++version;flight?.abort();Object.assign(S,last);detailPage=view.detailPage||0;release();render();notifyUser('Consulta cancelada');$('content').focus();return true
 }
 if(a==='retry'){refresh();return true}
 if(!signed)return true;
 if(pendingKey&&['filters','period','perspective','page'].includes(a)&&last){++version;flight?.abort();release();Object.assign(S,last);detailPage=view.detailPage||0}
 if(a==='expand'){const before=positions(),restoreRank=keepRankPosition();expanded=expanded===v?'':v;updateExpansion();restoreRank();flip(before);return true}
 if(a==='coverage'){coverageInfo().then(t=>{if($('coverageText'))$('coverageText').textContent=t}).catch(e=>{if($('coverageText'))$('coverageText').textContent=waitMessage(e)});return true}
 if(a==='download'){download().catch(e=>{if(signed)dialog('Arquivo indisponível','<p>'+esc(waitMessage(e))+'</p>')});return true}
 if(a==='detailnextpage'||a==='detailprevpage'){detailPage+=a==='detailnextpage'?1:-1;refresh();return true}
 if(['page','campaign','apply','preset','remove','drill','month','clear','objective'].includes(a))detailPage=0;
 if(a==='mediaRetry'){enqueue(el.closest('.mediaFrame'),true);return true}
 return false
}

const mediaIcon='<svg class="statusIcon" viewBox="0 0 24 24" aria-hidden="true">'+iconPaths.creatives+'</svg>';
function mediaState(type){
 return '<div class="mediaState" role="status">'+mediaIcon+(type==='load'?'Carregando prévia…':type==='none'?'Prévia indisponível.':'Não foi possível carregar a prévia.'+b('Tentar novamente','mediaRetry'))+'</div>'
}
function gallery(list,rs){
 const entries=(view.pieces||[]).map((piece,i)=>({...piece,pieceIndex:i})).filter(({c,name})=>fold([c?.name,c?.platform,name].join(' ')).includes(fold(S.search)));
 const count=view.pieceTotal??entries.length,p=demoMode?Math.min(S.p,Math.max(0,Math.ceil(count/6)-1)):S.p;
 return '<div class="tabletools"><input type="search" id="search" placeholder="'+(demoMode?'Buscar campanha ou plataforma':'Buscar nesta página')+'"  aria-label="Pesquisar criativos" value="'+esc(S.search)+'"><span class="small">'+count+' peças'+(demoMode?' fictícias':' no inventário')+'</span></div><div class="gallery" id="pieces">'+(demoMode?entries.slice(p*6,p*6+6):entries).map(({c,name,pieceIndex,description})=>'<article class="card creative"><div class="mediaFrame skeleton" data-piece="'+pieceIndex+'">'+mediaState('load')+'</div><div class="creativebody"><span class="ctag">'+esc(c?.platform)+'</span><strong>'+esc(name)+'</strong><details><summary>Detalhes da peça</summary>'+esc(description)+'</details>'+(c?b('Ver campanha ›','campaign',c.id):'')+'</div></article>').join('')+'</div>'+pager(count,6,p)+(entries.length?'':'<p role="status">Nenhuma peça encontrada nesta página.</p>')
}
let observer,queue=[],running=0,mediaGen=0,mediaAbort;
function disposeMedia(){
 mediaGen++;observer?.disconnect();mediaAbort?.abort();queue=[];running=0;
}
function watchMedia(){
 disposeMedia();mediaAbort=new AbortController();$('pieces')._live=true;
 observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){observer.unobserve(e.target);enqueue(e.target,false)}},{rootMargin:'80px'});
 document.querySelectorAll('[data-piece]').forEach(x=>observer.observe(x))
}
function enqueue(el,retry){
 el.classList.add('skeleton');el.innerHTML=mediaState('load');queue.push({el,retry});pump()
}
function pump(){
 const g=mediaGen;
 while(running<3&&queue.length){
   const {el,retry}=queue.shift();if(!el.isConnected)continue;
   running++;displayPiece(el,retry,g).finally(()=>{if(g===mediaGen){running--;pump()}})
 }
}
async function displayPiece(el,retry,g){
 const piece=view.pieces[Number(el.dataset.piece)],live=()=>el.isConnected&&g===mediaGen;
 const failure=()=>{if(live()){el.classList.remove('skeleton');el.innerHTML=mediaState('error')}};
 try{
   const ref=await reference(piece,retry,mediaAbort.signal);if(!live())return;
   if(!ref){el.innerHTML=mediaState('none');return}
   if(ref.public){const link=document.createElement('a');link.href=ref.href;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Abrir publicação ↗';el.replaceChildren(link);return}
   if(ref.video){
     const video=document.createElement('video');video.preload='none';video.controls=true;video.playsInline=true;video.src=ref.href;video.setAttribute('aria-label',piece.name);
     video.onerror=()=>{if(!retry&&live())enqueue(el,true);else failure()};el.replaceChildren(video);return
   }
   const image=new Image();image.referrerPolicy='no-referrer';image.alt='Ampliar '+piece.name;image.src=ref.href;
   await image.decode();if(!live())return;
   const button=document.createElement('button');button.className='mediaOpen';button.append(image);
   button.onclick=()=>{dialog(piece.name,'<img id="zoom" alt="'+esc(piece.name)+'"><p>'+esc(piece.description)+'</p>');$('zoom').src=image.src};
   el.replaceChildren(button);rise(button,320);
 }catch(e){if(!demoMode&&!retry&&live()&&!e.status&&e.name!=='AbortError'){enqueue(el,true);return}failure()}
 finally{if(live()&&!el.textContent.includes('Carregando'))el.classList.remove('skeleton')}
}
