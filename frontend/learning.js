// O guia acompanha a tela sem mudar a seleção nem gravar preferências.
const dateSpan=(start,end)=>[start,end].map(d=>d.split('-').reverse().join('/')).join(' a ');
function guideSteps(){
 return [
  ['Por onde começar?','Na Visão geral, confira o gasto. Por iniciativa, explore uma ação fictícia. Por mídia, siga da plataforma até a conta e a campanha.','perspective'],
  ['Compare períodos equivalentes','Em Filtros, escolha datas e campanha. Aplique e confira as etiquetas. Remova uma etiqueta para ampliar o recorte. Compare meses com a mesma cobertura.','actions'],
  ['O que o investimento entregou?','Compare campanhas de mesmo objetivo. O CPR mede o custo de um resultado da plataforma. O CPL usa registros sintéticos. Abra “?” para conferir a conta.','kpis'],
  ['Leia as diferenças','Uma campanha de tráfego pode gerar leads. Compare o gasto com o resultado pretendido e preserve as conversões comprovadas. Uma iniciativa pode reunir várias campanhas.','distribution'],
  ['Compare lado a lado','Abra Campanhas. Em Minhas colunas, busque os indicadores, ordene com as setas e salve um perfil. Clique no cabeçalho para classificar.','campaign-table'],
  ['Examine as peças','Em Criativos, abra uma prévia ou volte à campanha. Uma prévia indisponível não indica ausência de investimento.','pieces'],
  ['Confira a cobertura','Zero foi observado. Um traço indica falta de valor. Consulte o motivo no “?”. Se a cobertura for parcial, use as datas e a base do próprio custo.','actions'],
  ['Explore os resultados','Em Resultados, compare eventos equivalentes. Em Campanhas, ajuste Minhas colunas. Em Criativos, abra uma peça para entender a mensagem.','nav']
 ].filter(step=>$(step[2]));
}
function returnToGuideOrigin(){
 (tourOrigin?.isConnected?tourOrigin:document.querySelector('.top [data-act="tour"]')).focus();
}
function renderTour(){
 document.querySelectorAll('.coachfocus').forEach(x=>x.classList.remove('coachfocus'));
 const coach=$('coach'),step=tour[S.tour];
 if(!step){S.tour=-1;coach.replaceChildren();return}
 const target=$(step[2]);
 target?.classList.add('coachfocus');
 coach.innerHTML='<div class="coach"><div class="lesson"><div class="eyebrow">Guia rápido · '+(S.tour+1)+' de '+tour.length+'</div><strong>'+step[0]+'</strong><div class="sub">'+step[1]+'</div></div>'+
 '<div class="lessonNav"><div class="actions">'+b('Indicadores','library')+b('Simular deduplicação','summit')+'</div><div class="actions">'+b('Sair do guia','tourend')+(S.tour?b('Anterior','tourprev'):'')+b(S.tour===tour.length-1?'Concluir':'Próximo','tournext','','primary')+'</div></div></div>';
 target?.scrollIntoView({block:'center'});
 coach.querySelector('[data-act="tournext"]').focus({preventScroll:true});
 rise(coach.querySelector('.lesson'),240);
}
function summaryForHelp(list,rs){ return sum(rs,list) }
// Cada entrada separa significado, cálculo e interpretação. Sem valores oficiais embutidos.
const lessons={
 spend:['Quanto foi aplicado em mídia no recorte.','Soma dos gastos registrados para as campanhas e os dias selecionados. Não há divisor.','Uma campanha compartilhada entra uma vez no panorama. O gasto total pode ser maior que o usado em um custo com cobertura parcial.'],
 result:['O evento que a plataforma atribuiu ao anúncio. Pode ser uma visita, uma compra ou um formulário.','Contagem informada pela mídia para o mesmo evento e janela de atribuição. Não há divisor.','Compare apenas eventos equivalentes. Um formulário na plataforma pode aparecer como duplicidade ou ficar sem registro de conversão.'],
 cpr:['Quanto custou cada resultado comparável de mídia.','Investimento pareado ÷ resultados Ads dos mesmos dias, evento e janela.','Sem resultados positivos ou sem pareamento, a razão fica indisponível. Visitas e formulários têm significados diferentes.'],
 leads:['Quantos pares de pessoa e iniciativa foram observados na mídia paga.','Cada pessoa conta uma vez por iniciativa no recorte. A união inclui vinculados e adicionais distintos. Não há divisor.','A mesma pessoa em duas iniciativas conta duas vezes. Somar campanhas ou plataformas pode repetir pares.'],
 leadsLinked:['Pares de pessoa fictícia e iniciativa com referência explícita e compatível à campanha.','Conte uma vez cada par na união das campanhas selecionadas. Não há divisor.','Uma pessoa pode aparecer em várias plataformas para a mesma iniciativa. O total não soma essas repetições.'],
 leadsAdditional:['Pares de mídia paga que ainda não estão na união vinculada deste recorte.','Do conjunto pago distinto, retire os pares já vinculados. Não há divisor.','No exercício, a UTM exata evidencia a origem paga. O recorte define quais pares adicionais estão presentes.'],
 cpl:['Quanto foi investido por par vinculado no universo indicado.','Investimento correspondente ÷ pares distintos vinculados na mesma janela financeira.','O numerador usa somente fatos de inscrição e captação com ao menos um par vinculado. Conte os pares distintos em todo o recorte.'],
 cplConsolidated:['Custo por lead distinto ao incluir os adicionais compatíveis.','Investimento de mídia paga correspondente ÷ união distinta de vinculados e adicionais na mesma janela.','Sem base positiva e compatível, o custo fica indeterminado. O consolidado geral não comprova o consolidado de geração de leads.'],
 coverage:['Cobertura financeira parcial','O custo cobre somente a parte do período com operandos compatíveis.','Confira o intervalo do investimento e a contagem usada no custo. A cobertura é uma condição, sem divisor próprio.','Leads posteriores ao corte podem aparecer no total de conversões. Incluí-los na divisão reduziria o custo artificialmente.'],
 initiative:['Iniciativa de marketing','A ação fictícia que a campanha promove, como um evento ou curso.','O catálogo sintético registra a identificação. Não é uma razão.','Uma campanha pode promover mais de uma iniciativa. Vínculo pendente significa que falta comprovação. Não se presume ausência de iniciativa.'],
 objective:['Objetivo publicitário','A finalidade da campanha, como gerar leads, vender ou atrair visitas.','Classificação pela finalidade e pelas evidências de mídia. Não é uma razão.','O filtro usa o objetivo nativo da plataforma. Tráfego pode gerar conversões comprovadas. O CPL específico de geração de leads não se aplica a outros objetivos.']
};
const ratios={nativeCpc:['spend','native','Investimento ÷ cliques nativos'],cpc:['spend','clicks','Investimento ÷ cliques no link'],nativeCtr:['native','imp','Cliques nativos ÷ impressões × 100'],ctr:['clicks','imp','Cliques no link ÷ impressões × 100'],cpm:['spend','imp','Investimento ÷ impressões × 1.000'],frequency:['imp','reach','Impressões ÷ alcance da mesma observação']};
const concepts=['coverage','initiative','objective'];
const learnTitle=k=>desc[k]?.[0]||lessons[k][0];
function learningPage(title,body){
 dialog(title,'<section class="learning">'+body+'</section>');
 $('dialog').scrollTop=0;
 const h=$('dialog-title');h.tabIndex=-1;h.focus({preventScroll:true});
}
function library(){
 const group=(title,ids)=>'<h3>'+title+'</h3><div class="topicGrid">'+ids.map(k=>b(esc(learnTitle(k)),'metric',k)).join('')+'</div>';
 learningPage('Como interpretar os indicadores',
  '<div class="learnLinks">'+b('Simular deduplicação','summit','','primary')+b('Fontes e cobertura','method')+'</div>'+

  group('Do anúncio à conversão',['spend','result','cpr','leads','leadsLinked','leadsAdditional','cpl','cplConsolidated'])+
  group('Contexto da seleção',concepts));
}
function openMethods(){
 learningPage('Como ler os dados','<div class="scopeLine">Seleção · '+dateSpan(S.start,S.end)+'</div>'+
 '<p>Compare ações do mesmo objetivo e período. A plataforma mede eventos. A base sintética conta cada pessoa uma vez por iniciativa no recorte pago.</p>'+
 '<div class="stateKey"><strong>0</strong><span>Valor observado igual a zero.</span><strong>—</strong><span>Sem valor disponível. Consulte o motivo quando informado.</span><strong>Não se aplica</strong><span>O indicador não corresponde ao objetivo.</span><strong>Pendente</strong><span>O vínculo ainda requer comprovação.</span><strong>Parcial</strong><span>O custo usa apenas a cobertura indicada.</span></div>'+
 '<p>'+esc(view.note||'')+'</p>'+sourceDetails()+'<div class="learnLinks">'+b('Indicadores','library')+b('Simular deduplicação','summit','','primary')+'</div>');
}
// A resposta reconciliada não tem uma razão por objetivo. Não inferir pelo filtro nativo.
function indicatorName(k){ return learnTitle(k) }
function costStatus(k,d){
 if(!['cpl','cplConsolidated','cpr','leads','leadsLinked','leadsAdditional'].includes(k))return '';
 const reason=measureState(k,d);
 return reason?'<span class="small">'+esc(reason)+'</span>':'';
}
function measureState(k,d){
 if(d[k]==null)return 'Sem valor para esta seleção';
 return Number(d[k])===0?'Zero observado':'';
}
function openMetric(k,el){

 const isConcept=concepts.includes(k),ratio=ratios[k];
 if(pendingKey&&!isConcept){learningPage(learnTitle(k),'<p>Seleção em atualização. Aguarde a confirmação dos dados para conferir a base de cálculo.</p>');return}
 const [meaning,formula,why]=isConcept?lessons[k].slice(1):lessons[k]||[desc[k][1],ratio?ratio[2]+'.':'Medida direta do recorte, sem divisor.',ratio?'Compare a mesma base e janela. Uma base nula ou igual a zero impede a divisão.':'Confira a unidade e a cobertura da fonte antes de comparar.'];
 const list=selection().filter(c=>active(c,S)),rs=rows(list);
 const group=el.closest('[data-result-group]');
 const bucket=group&&groups(list,rs,'objective')[Number(group.dataset.resultGroup)];
 const d=bucket?bucket.d:summaryForHelp(list,rs);
 const cost=k==='cpl'||k==='cplConsolidated';
 const span=dateSpan(S.start,S.end);
 const note=measureState(k,d);
 const title=indicatorName(k,d);
 const contextLabel=demoMode?'Demonstração fictícia · ':'';
 const label=bucket?dimensionLabel('objective',bucket.v):S.campaign?list[0]?.name:'Seleção atual';
 const details=[];
 if(k==='cpr'&&d.cprDays!=null)details.push(d.cprDays+' dias pareados');
 if(['result','cpr'].includes(k)&&d.resultLabel)details.push(resultDescription(d));
 const ops=k==='cpr'?['cprInvestment','cprResults']:k==='cpl'?['cplLinkedInvestment','cplLinkedLeads']:cost?['cplConsolidatedInvestment','cplConsolidatedLeads']:ratio?.slice(0,2);
 const value=id=>esc(fmt(id,d[id]));
 const operandLabel=(id,i)=>desc[id]?.[0]||(i&&k==='cpl'?'Pares vinculados':'Leads distintos');
 const operand=(id,i)=>'<div><span>'+(i?'Denominador':'Numerador')+'</span><b>'+value(id)+'</b><small>'+esc(operandLabel(id,i))+'</small></div>';
 const missing=ops?.some(id=>d[id]==null);
 const intro=isConcept?'<div class="scopeLine">Metodologia · '+'Conceito'+'</div>':
 '<div class="learnSummary"><div><span>'+esc(contextLabel+label)+'</span><strong>'+value(k)+'</strong></div><div>'+span+'<br>'+esc(note)+'</div></div>';
 learningPage(title,intro+'<p>'+esc(meaning)+'</p><h3>Como interpretar</h3><p>'+esc(formula)+'</p>'+
 (!isConcept&&ops?'<div class="operands">'+ops.map(operand).join('')+'</div>':'')+
 (details.length&&!isConcept?'<div class="scopeLine">'+esc(details.join(' · '))+'</div>':'')+
 (missing?'<p class="operandNote">O traço indica um componente não informado nesta seleção.</p>':'')+
 '<p>'+esc(why)+'</p>'+
 '<div class="learnLinks">'+b('Indicadores','library')+b('Simular deduplicação','summit','','primary')+b('Entendi','close')+'</div>');
}

// Exercício independente. Apenas números fictícios, sem acesso ao catálogo, API ou preferências.
function summitModel(repetitions,additional){
 const platforms=[['Meta',4800,240,157],['Google',3400,170,128],['TikTok',2400,120,82]];
 const total=col=>platforms.reduce((sum,row)=>sum+row[col],0);
 const spend=total(1),ads=total(2),gross=total(3),linked=gross-repetitions,distinct=linked+additional;
 return {platforms,spend,ads,gross,linked,distinct,cpr:spend/ads,linkedCost:spend/linked,fullCost:spend/distinct};
}
function openSummit(){
 const slider=(id,label,max,value)=>'<label class="labControl" for="'+id+'"><span>'+label+'</span><output for="'+id+'" id="'+id+'Value">'+value+'</output><input type="range" id="'+id+'" min="0" max="'+max+'" value="'+value+'"></label>';
 const bar=(id,label)=>'<div class="labMeasure"><div><span>'+label+'</span><b id="'+id+'Count"></b></div><div class="labTrack" aria-hidden="true"><i id="'+id+'Bar"></i><i id="'+id+'Delta"></i></div></div>';
 const cost=(id,label)=>'<div><span>'+label+'</span><b id="'+id+'Cost"></b><small id="'+id+'Base"></small></div>';
 const base=summitModel(80,50);
 const brl=v=>esc(money.format(v));
 learningPage('Do anúncio ao lead',
  '<div class="labFlag">Exemplo fictício · fora dos indicadores do painel</div>'+
  '<div class="labNav">'+['Plataformas','Pares distintos','Cobertura'].map((t,i)=>b(t,'labStep',String(i))).join('')+'</div>'+
  '<div id="labStage"><div id="labPlatforms"><h3>O mesmo CPR pode esconder custos diferentes</h3>'+
  '<p>Em uma única iniciativa, as três plataformas contam o mesmo tipo de resultado durante o mesmo período.</p>'+
  '<div class="labPlatforms">'+base.platforms.map(([name,spend,ads,leads])=>'<section><h4>'+name+'</h4><b>'+brl(spend)+'</b><span>'+ads+' resultados Ads</span><span>'+leads+' vinculados</span><div class="labTrack" aria-hidden="true"><i style="width:'+100*leads/240+'%"></i></div><span>CPR <b>'+brl(spend/ads)+'</b></span><span>CPL vinculado <b>'+brl(spend/leads)+'</b></span></section>').join('')+'</div>'+
  '<p>O gasto total de '+brl(base.spend)+' gerou '+n(base.ads)+' resultados comparáveis. Já as '+base.gross+' contagens vinculadas podem incluir a mesma pessoa em mais de uma plataforma.</p></div>'+
  '<div id="labPairs" hidden><h3>Cada pessoa conta uma vez por iniciativa</h3>'+
  '<div class="labControls">'+slider('duplicates','Ocorrências repetidas',180,80)+slider('additional','Pares adicionais',120,50)+'</div>'+
  '<div class="labBars">'+bar('gross','Contagens das plataformas')+bar('linked','Vinculados distintos')+bar('all','Total distinto')+'</div>'+
  '<div class="labCosts">'+cost('ad','CPR')+cost('paired','CPL vinculado')+cost('total','CPL consolidado')+'</div>'+
  '<p id="labExplain" role="status"></p></div>'+
  '<div id="labWindow" hidden><h3>E se os dados de investimento terminarem antes?</h3>'+
  '<p>O investimento cobre os primeiros dez dias. Veja como o total de leads muda quando chegam novos registros.</p>'+
  '<div class="labControls">'+slider('later','Pares após o corte',150,60)+'</div>'+
  '<div class="labBars">'+bar('pairedDays','Dias 1 a 10 · base do custo')+bar('extended','Dias 1 a 15 · total de leads')+'</div>'+
  '<p id="windowExplain" role="status"></p></div></div>'+
  '<div class="learnLinks">'+b('Reiniciar','labReset')+b('Voltar','labBack')+b('Ver pares distintos','labNext','','primary')+'</div>');
 // Escala única até o máximo do exercício, inclusive após o corte.
 const maxPairs=base.gross+Number($('additional').max)+Number($('later').max);
 const steps=['labPlatforms','labPairs','labWindow'];
 let stage=0;
 const set=(id,t)=>$(id).textContent=t;
 function drawBar(id,val,delta,caption){
  set(id+'Count',caption);
  $(id+'Bar').style.width=100*val/maxPairs+'%';
  $(id+'Delta').style.width=100*delta/maxPairs+'%';
 }
 function update(){
  const [rep,extra,later]=['duplicates','additional','later'].map(id=>{
   const v=$(id).valueAsNumber;set(id+'Value',v);return v;
  });
  const x=summitModel(rep,extra);
  drawBar('gross',x.gross,0,x.gross);
  drawBar('linked',x.linked,0,x.gross+' − '+rep+' = '+x.linked);
  drawBar('all',x.linked,extra,x.linked+' + '+extra+' = '+x.distinct);
  const moneyLabel=money.format(x.spend);
  for(const [id,amount,den] of [['ad',x.cpr,x.ads],['paired',x.linkedCost,x.linked],['total',x.fullCost,x.distinct]]){
   set(id+'Cost',money.format(amount));set(id+'Base',moneyLabel+' ÷ '+n(den));
  }
  set('labExplain','Pares adicionais ('+extra+') ficam fora da união vinculada e não são atribuídos a plataformas. O CPR permanece igual.');
  drawBar('pairedDays',x.distinct,0,x.distinct);
  drawBar('extended',x.distinct,later,x.distinct+later);
  set('windowExplain','Cobertura financeira parcial. O CPL consolidado continua em '+money.format(x.fullCost)+' ('+moneyLabel+' ÷ '+x.distinct+'). Os '+later+' pares posteriores entram somente na contagem até o dia 15.');
 }
 const nav=$('dialog-body').querySelectorAll('[data-act="labStep"]');
 function show(i){
  stage=i;steps.forEach((id,j)=>{$(id).hidden=i!==j;nav[j].setAttribute('aria-pressed',String(i===j))});
  const move=a=>$('dialog-body').querySelector('[data-act="'+a+'"]');
  move('labNext').textContent=['Ver pares distintos','Ver cobertura','Concluir'][i];
  move('labBack').textContent=i?'Anterior':'Indicadores';
  $('dialog').scrollTop=0;
  if(i!==0||document.activeElement!==$('dialog-title'))nav[i].focus({preventScroll:true});
  rise($(steps[i]),240);
  $(steps[i]).querySelectorAll('.labTrack').forEach((track,index)=>{
   track.style.transformOrigin='left';
   motion(track,[{transform:'scaleX(0)'},{transform:'none'}],320,44*index);
  });
 }
 const root=$('dialog-body').querySelector('.learning');
 root.oninput=update;
 root.onclick=e=>{
  const btn=e.target.closest('button');if(!btn)return;
  const a=btn.dataset.act;
  if(a==='labStep')show(Number(btn.dataset.val));
  if(a==='labReset'){
   root.querySelectorAll('input').forEach(x=>x.value=x.defaultValue);update();show(stage);
  }
  if(a==='labBack')stage?show(stage-1):library();
  if(a==='labNext')stage<2?show(stage+1):close();
 };
 update();show(0);
}
function learningAction(a,v,el){

 if(a.startsWith('lab'))return true;
 if(a==='summit'){openSummit();return true}
 if(a==='library'){library();return true}
 if(a==='method'){openMethods();return true}
 if(a==='metric'){openMetric(v,el);return true}
 return false;
}
