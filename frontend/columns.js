// Apenas preferências de apresentação. Não recebe objetos de campanha ou sessão.
function makeColumnStore(environment, presets, storage, ids){
 const key='amdh.'+environment+'.columns.v2';
 const contexts=['overview','campaigns','results'];
 const available=new Set(presets.all);
 const clean=x=>Array.isArray(x)?[...new Set(x.filter(id=>available.has(id)))]:[];
 const normalize=s=>typeof s==='string'?s.normalize('NFC').replace(/[\u0000-\u001f\u007f]/g,' ').trim().replace(/\s+/g,' '):'';
 const fold=s=>normalize(s).toLocaleLowerCase('pt-BR');
 const defaultId=ctx=>ctx==='results'?'results':'main';
 const empty=()=>({version:2,profiles:[],tables:Object.fromEntries(contexts.map(c=>[c,{active:defaultId(c),custom:[]}]))});
 function parse(raw){
  const next=empty();
  if(raw?.version!==2)return next;
  if(Array.isArray(raw.profiles))for(const p of raw.profiles){
   const cols=clean(p?.columns),name=normalize(p?.name);
   if(!name||name.length>64||!cols.length||typeof p?.id!=='string'||!/^p-[a-z0-9-]{1,80}$/.test(p.id))continue;
   if(!next.profiles.some(x=>x.id===p.id||fold(x.name)===fold(name)))next.profiles.push({id:p.id,name,columns:cols})
  }
  for(const c of contexts){
   const v=raw.tables?.[c],custom=clean(v?.custom),a=v?.active;
   if(typeof a==='string'&&(Object.hasOwn(presets,a)||next.profiles.some(p=>p.id===a)||a==='custom'&&custom.length))next.tables[c]={active:a,custom}
  }
  return next
 }
 let state=empty(),persistent=true;
 try{state=parse(JSON.parse(storage().getItem(key)||'null'))}catch{persistent=false}
 function commit(next){
  state=parse(next);
  try{storage().setItem(key,JSON.stringify(state));persistent=true}catch{persistent=false}
  return persistent
 }
 const find=id=>state.profiles.find(p=>p.id===id);
 const current=c=>state.tables[c].active;
 function resolve(c,id=current(c)){
  const cols=find(id)?.columns??(id==='custom'?state.tables[c].custom:Object.hasOwn(presets,id)?presets[id]:null);
  return [...(cols?.length?cols:presets[defaultId(c)])]
 }
 function apply(c,id){
  if(!contexts.includes(c))return false;
  const next=structuredClone(state);next.tables[c].active=id;return commit(next)
 }
 function save(c,id,rawName,order){
  const name=normalize(rawName),columns=clean(order),p=find(id);
  if(!columns.length)throw Error('Escolha pelo menos um indicador.');
  if(!name&&(p||id==='new'))throw Error('Informe o nome do perfil.');
  if(name.length>64||/https?:\/\/|^bearer\s/i.test(name))throw Error('Escolha um nome de até 64 caracteres, sem links ou credenciais.');
  if(name&&state.profiles.some(x=>x.id!==id&&fold(x.name)===fold(name)))throw Error('Já existe um perfil com esse nome. Escolha outro.');
  const next=structuredClone(state);
  if(name){
   const target=p?next.profiles.find(x=>x.id===id):{id:'p-'+ids()};
   Object.assign(target,{name,columns});
   if(!p)next.profiles.push(target);
   next.tables[c].active=target.id
  }else next.tables[c]={active:'custom',custom:columns};
  return commit(next)
 }
 function remove(id){
  const next=structuredClone(state);
  next.profiles=next.profiles.filter(p=>p.id!==id);
  for(const c of contexts)if(next.tables[c].active===id)next.tables[c].active=defaultId(c);
  return commit(next)
 }
 function reset(c){
  const next=structuredClone(state);next.tables[c]={active:defaultId(c),custom:[]};return commit(next)
 }
 return {key,resolve,current,find,apply,save,remove,reset,defaultId,get profiles(){return state.profiles},get persistent(){return persistent},hasCustom:c=>!!state.tables[c].custom.length}
}
function moveColumn(order,from,to){
 const items=[...order];
 if(!Number.isInteger(from)||!Number.isInteger(to)||Math.min(from,to)<0||Math.max(from,to)>=items.length)return items;
 items.splice(to,0,items.splice(from,1)[0]);return items
}

const columnStore=makeColumnStore('portfolio',colsets,()=>localStorage,()=>crypto.randomUUID());
const columnTitles={main:'Indicadores principais',delivery:'Alcance e tráfego',results:'Resultados e leads',all:'Todos os indicadores',custom:'Seleção atual'};
const tableNames={overview:'Visão geral',campaigns:'Campanhas',results:'Resultados'};
function columnOptions(ctx,id=columnStore.current(ctx)){
 const option=(v,label)=>'<option value="'+esc(v)+'"'+(id===v?' selected':'')+'>'+esc(label)+'</option>';
 return (id==='new'?option('new','Novo perfil'):'')+'<optgroup label="Predefinições">'+Object.keys(colsets).map(k=>option(k,columnTitles[k])).join('')+'</optgroup>'+
 (columnStore.hasCustom(ctx)?option('custom',columnTitles.custom):'')+
 (columnStore.profiles.length?'<optgroup label="Meus perfis">'+columnStore.profiles.map(p=>option(p.id,p.name)).join('')+'</optgroup>':'')
}
let editor=null,drag=null,restoreButton=false;
const columnLabel=k=>desc[k][0];
const colIcon=(path)=>'<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" fill="none" aria-hidden="true"><path d="'+path+'"/></svg>';
const grip='<svg width="14" height="22" viewBox="0 0 14 22" fill="currentColor" aria-hidden="true">'+[4,11,18].map(y=>'<circle cx="4" cy="'+y+'" r="1.6"/><circle cx="10" cy="'+y+'" r="1.6"/>').join('')+'</svg>';
function openColumns(id=columnStore.current(S.page),copy){
 const ctx=S.page,profile=columnStore.find(id);
 editor={ctx,id,order:copy?[...copy]:columnStore.resolve(ctx,id)};
 const named=!!profile||id==='new';
 const hint=profile?'As alterações valem em todas as tabelas que usam este perfil.':'Dê um nome para reutilizar esta seleção em outras tabelas.';
 dialog('Minhas colunas',
 '<div id="columnEditor"><div class="ceProfile"><label>Perfil de colunas<select id="ceProfiles">'+columnOptions(ctx,id)+'</select></label>'+
 '<button type="button" class="btn" data-ce="new">+ Novo perfil</button></div>'+
 '<div class="ceName"><label>Nome do perfil'+(named?'':' <span class="small">(opcional)</span>')+'<input id="ceName" autocomplete="off" maxlength="64" value="'+esc(profile?.name||'')+'" placeholder="Ex. Visão executiva"></label>'+
 (profile?'<button class="btn ceDelete" data-ce="delete">Excluir perfil</button>':'')+'</div>'+
 '<div class="ceHint" id="ceHint">'+(id==='new'?'O novo perfil começa com as colunas selecionadas.':hint)+'</div>'+
 '<div id="ceConfirm" hidden><strong>Excluir este perfil de todas as tabelas?</strong><div class="actions"><button class="btn" data-ce="keep">Manter</button><button class="btn ceDelete" data-ce="confirm">Confirmar exclusão</button></div></div>'+
 '<div class="ceGrid"><section aria-labelledby="ceAvailable"><h3 id="ceAvailable">Indicadores</h3><input type="search" id="ceSearch" placeholder="Buscar indicador" aria-label="Buscar indicador" autocomplete="off"><div id="ceChoices">'+
 colsets.all.map(k=>'<label><input type="checkbox" value="'+k+'" data-choice="'+k+'"><span>'+esc(columnLabel(k))+'</span></label>').join('')+'</div></section>'+
 '<section aria-labelledby="ceSelected"><h3 id="ceSelected">Ordem na tabela <span class="badge" id="ceCount"></span></h3><div id="ceInstructions">Arraste pela alça ou use Alt + ↑ e Alt + ↓.</div><ol id="ceOrder" aria-describedby="ceInstructions"></ol></section></div>'+
 '<div class="ceFooter"><div class="ceHint" id="ceMessage" role="status" aria-live="polite"></div><div class="ceButtons"><button class="btn" data-ce="reset">Restaurar padrão</button><button class="btn" data-ce="cancel">Cancelar</button><button class="btn primary" data-ce="save">Salvar e aplicar</button></div></div></div>');
 $('dialog').setAttribute('data-columns','');$('dialog').scrollTop=0;
 $('ceName').setAttribute('aria-describedby','ceHint');
 $('ceProfiles').onchange=e=>openColumns(e.target.value);
 $('ceSearch').oninput=e=>{
   const q=fold(e.target.value.trim());
   for(const x of $('ceChoices').children)x.hidden=!fold(x.textContent).includes(q)
 };
 $('ceChoices').onchange=e=>{
   const k=e.target.dataset.choice;if(!k)return;
   editor.order=e.target.checked?[...editor.order,k]:editor.order.filter(x=>x!==k);
   paintColumns(columnLabel(k)+(e.target.checked?' adicionado.':' removido.'));
   if(e.target.checked)$('ceOrder').scrollTop=$('ceOrder').scrollHeight
 };
 $('columnEditor').onclick=e=>{
  const action=e.target.closest('[data-ce]');if(!action)return;
  const key=action.dataset.ce,row=action.closest('[data-item]'),metric=row?.dataset.item;
  if(key==='new'){openColumns('new',editor.order);return}
  if(key==='cancel'){close();return}
  if(key==='delete'||key==='keep'){
    $('ceConfirm').hidden=key==='keep';
    if(key==='delete')$('ceConfirm').querySelector('button').focus();else document.querySelector('[data-ce="delete"]').focus();
    return
  }
  if(key==='confirm'){finishColumns(columnStore.remove(editor.id),'Perfil excluído');return}
  if(key==='reset'){finishColumns(columnStore.reset(ctx),'Padrão restaurado em '+tableNames[ctx]);return}
  if(key==='save'){
   if(!$('ceConfirm').hidden){$('ceConfirm').querySelector('button').focus();return}
   try{
    const name=$('ceName').value;
    const same=Object.hasOwn(colsets,id)&&!name.trim()&&editor.order.join()===colsets[id].join();
    const ok=same?columnStore.apply(ctx,id):columnStore.save(ctx,id,name,editor.order);
    finishColumns(ok,'Colunas aplicadas em '+tableNames[ctx])
   }catch(err){
    $('ceMessage').textContent=err.message;$('ceMessage').setAttribute('data-error','');
    if(editor.order.length)$('ceName').focus();else $('ceChoices').querySelector('input').focus()
   }return
  }
  const i=editor.order.indexOf(metric);if(i<0)return;
  if(key==='remove'){
   editor.order.splice(i,1);paintColumns(columnLabel(metric)+' removido.');
   ($('ceOrder').children[Math.min(i,editor.order.length-1)]?.querySelector('[data-ce="remove"]')||$('ceSearch')).focus();return
  }
  if(key==='up'||key==='down')reorder(i,i+(key==='up'?-1:1),key)
 };
 $('ceOrder').onkeydown=e=>{
   const row=e.target.closest('[data-item]');if(!row||!e.altKey||!['ArrowUp','ArrowDown'].includes(e.key))return;
   e.preventDefault();const i=editor.order.indexOf(row.dataset.item);reorder(i,i+(e.key==='ArrowUp'?-1:1),e.target.dataset.ce)
 };
 $('ceOrder').onpointerdown=startColumnDrag;
 paintColumns();(id==='new'?$('ceName'):$('ceProfiles')).focus({preventScroll:true})
}
function paintColumns(message){
 const selected=editor.order,order=$('ceOrder'),old=order.scrollTop;
 const rects=new Map([...order.querySelectorAll('[data-item]')].map(row=>[row.dataset.item,row.getBoundingClientRect().top]));
 const control=(op,label,icon,off)=>'<button class="ceControl" data-ce="'+op+'" aria-label="'+esc(label)+'" title="'+esc(label)+'"'+(off?' disabled':'')+'>'+colIcon(icon)+'</button>';
 order.innerHTML=selected.map((k,i)=>'<li data-item="'+k+'"><span class="ceGrip" aria-hidden="true">'+grip+'</span><span class="ceText">'+esc(columnLabel(k))+'</span>'+
 control('up','Subir '+columnLabel(k),'M5 15l7-7 7 7',i===0)+control('down','Descer '+columnLabel(k),'M5 9l7 7 7-7',i===selected.length-1)+control('remove','Remover '+columnLabel(k),'M6 6l12 12M6 18L18 6')+'</li>').join('')||'<li class="ceHint">Selecione um indicador para começar.</li>';
 order.scrollTop=old;
 $('ceCount').textContent=selected.length;
 for(const node of $('ceChoices').querySelectorAll('input'))node.checked=selected.includes(node.value);
 $('ceMessage').removeAttribute('data-error');
 $('ceMessage').textContent=message||'Tabela de '+tableNames[editor.ctx]+'. Indicadores sem dados permanecem na seleção.';
 for(const row of order.querySelectorAll('[data-item]')){
  const oldY=rects.get(row.dataset.item);
  if(oldY==null){if(message)rise(row,180);continue}
  const delta=oldY-row.getBoundingClientRect().top;if(delta)motion(row,[{transform:'translateY('+delta+'px)'},{transform:'none'}],240)
 }
}
function reorder(from,to,focus){
 const k=editor.order[from];if(!k||to<0||to>=editor.order.length||from===to)return;
 editor.order=moveColumn(editor.order,from,to);paintColumns(columnLabel(k)+' na posição '+(to+1)+' de '+editor.order.length+'.');
 const row=$('ceOrder').children[to],preferred=row.querySelector('[data-ce="'+focus+'"]');
 const button=preferred&&!preferred.disabled?preferred:row.querySelector('button:not(:disabled)');
 button.focus({preventScroll:true});row.scrollIntoView({block:'nearest'})
}
function startColumnDrag(e){
 const handle=e.target.closest('.ceGrip');if(!handle||!e.isPrimary||e.button!==0||drag)return;
 e.preventDefault();const row=handle.closest('li'),list=$('ceOrder'),items=[...list.children],from=items.indexOf(row),start=e.clientY,scroll=list.scrollTop;
 let to=from,raf=0,y=start;
 handle.setPointerCapture(e.pointerId);row.classList.add('ceMoving');list.classList.add('ceDragging');
 function move(){
  const bounds=list.getBoundingClientRect();
  const speed=y<bounds.top+24?-7:y>bounds.bottom-24?7:0;
  if(speed)list.scrollTop+=speed;
  const dy=y-start+list.scrollTop-scroll;
  row.style.transform='translateY('+dy+'px)';
  const middle=row.offsetTop+row.offsetHeight/2+dy;
  to=items.reduce((i,x,j)=>middle>=x.offsetTop?j:i,0);
  items.forEach((x,j)=>{if(j!==from)x.style.transform=j>from&&j<=to?'translateY(-'+(row.offsetHeight+6)+'px)':j>=to&&j<from?'translateY('+(row.offsetHeight+6)+'px)':''});
  raf=requestAnimationFrame(move)
 }
 function end(commit){
  if(!drag)return;
  drag=null;cancelAnimationFrame(raf);handle.onpointermove=handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=null;
  if(handle.hasPointerCapture(e.pointerId))handle.releasePointerCapture(e.pointerId);
  list.classList.remove('ceDragging');row.classList.remove('ceMoving');for(const x of items)x.style.transform='';
  if(commit&&editor&&from!==to)reorder(from,to,'down')
 }
 drag=()=>end(false);handle.onpointermove=event=>{y=event.clientY};
 handle.onpointerup=event=>{cancelAnimationFrame(raf);y=event.clientY;move();end(true)};
 handle.onlostpointercapture=handle.onpointercancel=()=>end(false);move()
}
function refreshColumns(){
 const cols=columnStore.resolve(S.page);
 if(S.sort!=='name'&&!cols.includes(S.sort)){S.sort=cols[0];S.asc=false}
 S.p=0;render()
}
function finishColumns(saved,msg){
 restoreButton=true;refreshColumns();close();
 if(saved)notifyUser(msg);
 else{notifyUser('Alterações válidas apenas nesta aba. O navegador bloqueou a gravação.');$('toast').textContent=$('toast').textContent.replace('✓','ⓘ')}
}
$('dialog').addEventListener('cancel',e=>{if(drag){e.preventDefault();drag()}});
$('dialog').addEventListener('close',()=>{
 if(!editor)return;
 drag?.();editor=null;$('dialog').removeAttribute('data-columns');
 if(restoreButton||document.activeElement===document.body)document.querySelector('[data-act="customcols"]')?.focus({preventScroll:true});
 restoreButton=false
});
