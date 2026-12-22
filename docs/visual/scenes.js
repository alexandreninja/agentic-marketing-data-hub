const params = new URLSearchParams(location.search);
const en = params.get('lang') === 'en';
const t = (pt, eng) => en ? eng : pt;
const asset = params.get('asset') || 'cover';
const hub = 'Agentic Marketing Data Hub';
const caseTitle = t('Plataforma de Gestão de Tráfego', 'Paid Media Management Platform');
document.documentElement.lang = en ? 'en' : 'pt-BR';

const art = (viewBox, body, cls = '') =>
  '<svg class="drawing '+cls+'" viewBox="'+viewBox+'" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
const paths = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
const mast = label => '<header><span class="mast-label">'+label+'</span></header>';
const foot = (note) => '<footer>'+note+'</footer>';
const eyebrow = s => '<div class="eyebrow">'+s+'</div>';
const title = (a,b) => eyebrow(a)+'<h1>'+b+'</h1>';
const screen = (name,alt) => '<img class="screen" src="../../review/screenshots/'+(en?(name==='executive'?'executive-en':'hub-en'):name)+'.png" alt="'+alt+'">';
const dashboard = screen('executive', t('Visão geral do dashboard no layout Executive','Executive dashboard overview'));
const hubScreen = screen('databuilder-light',t('Visão geral da demonstração do Hub','Overview in the Hub demo'));
function showcase(image) {
  return '<div class="showcase"><div class="screen-mat">'+image+'</div></div>';
}
const intro = t('Case profissional','Professional case study');

const author = 'Alexandre Carvalho Ribeiro Costa';
const tagline = 'Marketing Analytics • Digital Analytics • MarTech • AI & Automation';
const story = t('Da planilha à plataforma','From spreadsheet to platform');
function cover() {
  const heading = t('Da planilha <em>à plataforma</em>', 'From spreadsheet <em>to platform</em>');
  const sub = t('Como desenvolvi uma solução de Marketing Intelligence para o Sebrae Rio',
    'How I built a Marketing Intelligence solution for Sebrae Rio');
  const caption = t('Dashboard Gerencial 2026','2026 Management Dashboard');
  const demo = t('Dados sintéticos','Synthetic data');
  return '<div class="cover-spread"><div class="cover-copy"><div class="byline"><strong>'+author+'</strong><span>'+tagline+'</span></div>'+
    '<h1>'+heading+'</h1><p>'+sub.replace('Marketing Intelligence','<span>Marketing Intelligence</span>')+'</p></div>'+
    '<figure><figcaption><b>'+caption+'</b><span>'+demo+'</span></figcaption>'+showcase(dashboard)+'</figure></div>';
}
const statement = (label, head, desc) => '<div class="statement">'+eyebrow(label)+'<h1>'+head+'</h1><p>'+desc+'</p></div>';
function feature(isHub) {
  const label = isHub ? t('Arquitetura reutilizável','Reusable architecture') : intro+' / Sebrae Rio';
  const head = isHub ? 'Agentic Marketing<br><em>Data Hub</em>' : t('Por dentro do<br><em>Executive.</em>','Inside the<br><em>Executive view.</em>');
  const body = isHub ? t('A partir do case, criei uma versão independente. O navegador e a API usam as mesmas regras de cálculo.','The engineering behind the case now powers an independent interface. The demo and local API use the same calculation engine.') :
    t('Quanto foi investido? O que cada campanha entregou? A visão gerencial reúne os três canais e preserva a unidade de cada objetivo.','How much was spent? What did each campaign deliver? The management view brings three channels together and keeps each objective in its own unit.');
  const detail = isHub ? t('HTML offline · Fontes · Testes','Offline HTML · Source code · Tests') : 'Meta Ads · Google Ads · TikTok Ads';
  return mast(isHub ? hub : t('Sebrae Rio · Dashboard Gerencial','Sebrae Rio · Management Dashboard'))+'<div class="feature"><div>'+statement(label,head,body)+'<div class="detail">'+detail+'</div></div>'+showcase(isHub?hubScreen:dashboard)+'</div>'+
    foot(isHub?t('O pacote reutilizável inclui somente ativos genéricos.','The reusable package includes only generic assets.'):t('Portfólio não oficial, não comercial · Dados sintéticos','Unofficial, noncommercial portfolio · Synthetic data'));
}
const row = (head,body) => '<div class="row"><h2>'+head+'</h2><p>'+body+'</p></div>';
const lines = items => '<div class="rows">'+items.map(x=>row(...x)).join('')+'</div>';
const item = (label,head,body) => '<div class="item">'+eyebrow(label)+'<h2>'+head+'</h2><p>'+body+'</p></div>';
const split = (left,right) => '<div class="split"><div>'+left+'</div><div>'+right+'</div></div>';
const cash = (pt,eng) => '<strong class="money">'+t(pt,eng)+'</strong>';
const calc = (tag,amount,count,unit) => '<div class="calc">'+eyebrow(tag)+amount+'<span>'+count+'</span><p>'+unit+'</p></div>';
const file = (name,head,body) => '<div class="file"><code>'+name+'</code><div><h2>'+head+'</h2><p>'+body+'</p></div></div>';
const arrow = '<span class="arrow" aria-hidden="true">→</span>';
const flow = (...s) => '<div class="flow">'+s.map(i=>'<b>'+i+'</b>').join(arrow)+'</div>';
// Three separated isometric sheets show the successive changes in grain.
const sheet = (y,colour,marks) => '<g transform="translate(0 '+y+')"><path d="M30 109 280 9 515 101 263 204Z" fill="'+colour+'" stroke="#073741" stroke-width="3"/>'+marks+'</g>';
const layerPrint = art('0 0 548 440',
  sheet(210,'#5479f3',paths(11,i=>'<path d="m'+(75+i*19)+' '+(106-i*7.6)+' 183 71" stroke="#c6d8ff" stroke-width="3"/>'))+
  sheet(116,'#64d6cf',paths(7,i=>'<path d="m'+(97+i*24)+' '+(112-i*9.6)+' 139 55" stroke="#086660" stroke-width="3"/>'))+
  sheet(20,'#ceff99',paths(4,i=>'<path d="m'+(172+i*30)+' '+(113-i*12)+' 47 -19 24 10 -47 19Z" fill="#306e56"/>')));
const gitPrint = art('0 0 1400 140','<path d="M25 32H1376" stroke="#a3b7d3" stroke-width="3"/><path d="M32 32C182 32 189 108 351 108H885" stroke="#164bdb" stroke-width="8"/><path d="M885 108C1084 108 1080 32 1347 32" stroke="#486486" stroke-dasharray="10 12" stroke-width="4"/>'+[[32,32],[351,108],[885,108],[1347,32]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="14" stroke="#164bdb" stroke-width="5" fill="'+(i===3?'#f6f8fc':'#164bdb')+'"/>').join(''));
const pulse = art('0 0 515 130',paths(8,i=>'<path d="M0 '+(58+i*5)+'C52 '+(115-i*10)+' 97 '+(12+i*12)+' 136 '+(76-i*8)+'S206 '+(3+i*5)+' 248 '+(58+i*4)+' 316 '+(108-i*8)+' 348 '+(60-i*4)+' 430 '+(18+i*7)+' 515 '+(71-i*6)+'" stroke="currentColor" stroke-width="2.3"/>'));
const ticks = art('0 0 515 130',paths(28,i=>'<path d="M'+(10+i*18)+' 95v-'+(28+(i%7)*8)+'" stroke="currentColor" stroke-width="5"/>'));
const codeItem = (subject,head,desc) => '<div class="stack-row"><span>'+subject+'</span><h2>'+head+'</h2><p>'+desc+'</p></div>';

function workbook() {
  const event = t('Evento A','Event A');
  const call = t('Edital B','Call B');
  const rows = [['Meta Ads',event,'P01'], ['Google Ads',event,'P01'], ['TikTok Ads',call,'P01']];
  const columns = [t('Canal','Channel'),t('Iniciativa','Initiative'),t('Pessoa','Person')];
  const grid = '<table><thead><tr aria-hidden="true"><td></td><th>A</th><th>B</th><th>C</th></tr><tr><td aria-hidden="true">1</td>'+
    columns.map(label=>'<th scope="col">'+label+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map((cells,i)=>'<tr><td aria-hidden="true">'+(i+2)+'</td>'+cells.map(value=>'<td>'+value+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  return '<div class="workbook"><div class="ledger">'+
    '<div class="sheet-bar">'+t('Registros de conversão','Conversion records')+'<small>'+t('Dados fictícios','Fictional data')+'</small></div>'+grid+'</div>'+
    '<div class="reading">'+row(t('Evento A · um lead','Event A · one lead'),t('Encontrei P01 em dois canais. Contei essa pessoa uma vez no evento.','I found P01 in two channels. I counted that person once for the event.'))+
    row(t('Edital B · outro lead','Call B · another lead'),t('Contei P01 novamente porque a inscrição era para outra iniciativa.','I counted P01 again because this registration was for a different initiative.'))+'</div></div>';
}
const scenes = {
  sheet:()=>plate(t('Consolidação manual','Manual reconciliation'),t('Três linhas. Quantos leads?','Three rows. How many leads?'),workbook(),
    t('Cada par de pessoa e iniciativa conta uma vez.','Each person–initiative pair counts once.')),
  overview:()=>tourStep(0), objective:()=>tourStep(1), results:()=>tourStep(2),
  evolution:()=>plate(t('Sebrae Rio / Medição','Sebrae Rio / Measurement'),t('Por que 1.780 viram 748?','Why does 1,780 become 748?'),
    split('<table><thead><tr><th>'+t('Canal','Channel')+'</th><th>Leads</th></tr></thead><tbody>'+
      [['Meta Ads',601],['Google Ads',589],['TikTok Ads',590],[t('Soma','Sum'),t('1.780','1,780')]].map(([name,n])=>'<tr><td>'+name+'</td><td>'+n+'</td></tr>').join('')+
      '</tbody></table>', '<div class="calc">'+eyebrow(t('Painel · Três canais','Dashboard · All channels'))+
      cash('748','748')+'<span>'+t('Pares distintos de pessoa e iniciativa','Distinct person–initiative pairs')+'</span><p>'+
      t('Se uma pessoa chega por dois canais para a mesma iniciativa, o painel a conta uma vez.','If someone arrives through two channels for the same initiative, the dashboard counts them once.')+'</p></div>'),
    t('Exemplo com dados sintéticos · Janeiro a dezembro de 2026','Synthetic example · January to December 2026')),
  case:()=>feature(false), editions:()=>feature(true),
  architecture:()=>plate(t('Arquitetura de dados','Data architecture'),t('Do anúncio ao painel.','From ad to dashboard.'),
    '<div class="lanes">'+item('Sebrae Rio · 2026',t('Entrega institucional','Institutional delivery'),t('Reconciliei dados de mídia e registros de conversão em camadas.','I reconciled media data and conversion records across layers.'))+
    flow('Bronze / Silver / Gold','Cloud Run','CloudPages')+
    item('Dashboard + Hub',t('Demonstração pública','Public demonstration'),t('A base sintética percorre o motor compartilhado nas duas interfaces.','Synthetic data runs through the shared engine in both interfaces.'))+
    flow(t('Gerador','Generator'),'makeModel',t('HTML ou API','HTML or API'))+'</div>',
    t('O replay em SQLite verifica os cálculos da demonstração.','SQLite replay verifies the demo calculations.')),
  measurement:()=>plate(t('Metodologia / Inscrições','Methodology / Registrations'),t('Um investimento, dois custos.','One budget, two costs.'),
    '<div class="measures">'+calc(t('CPR · Resultados de anúncios','CPR · Ad results'),cash('R$ 4,75','BRL 4.75'),t('R$ 65.599,13 ÷ 13.796','BRL 65,599.13 ÷ 13,796'),t('Resultados de inscrição reportados pelas plataformas.','Registration results reported by ad platforms.'))+
    calc(t('CPL consolidado · Conversões','Consolidated CPL · Conversions'),cash('R$ 145,13','BRL 145.13'),t('R$ 65.599,13 ÷ 452','BRL 65,599.13 ÷ 452'),t('Pares distintos de pessoa e iniciativa com evidência de mídia paga.','Distinct person–initiative pairs with evidence of paid media.'))+'</div>',
    t('Três canais · Mesmo investimento elegível · Dados sintéticos de 2026','Three channels · Same eligible spend · Synthetic 2026 data')),
  medallion:()=>plate(t('Engenharia / Arquitetura Medallion','Engineering / Medallion architecture'),t('Três camadas de dados.','Three layers of data.'),
    split(layerPrint,lines([['Bronze',t('Guarda as extrações e a origem de cada registro.','Retains source extracts and the provenance of each record.')],['Silver',t('Reconcilia campanhas, iniciativas e evidências de conversão.','Reconciles campaigns, initiatives and conversion evidence.')],['Gold',t('Entrega agregados com a unidade e o recorte solicitados.','Delivers aggregates for the requested unit and selection.')]])), 'Sebrae Rio · 2026'),
  engineering:()=>plate(t('Engenharia / Uso de IA','Engineering / AI assistance'),t('Da hipótese ao cálculo.','From hypothesis to calculation.'),
    '<div class="signals"><div>'+pulse+item(t('IA probabilística','Probabilistic AI'),t('Investigar a variação','Investigate a change'),t('Um agente pode sugerir como testar se a entrada de um canal alterou o CPL.','An agent can suggest how to test whether adding a channel changed CPL.'))+'</div><div>'+ticks+
    item(t('Código determinístico','Deterministic code'),t('Recalcular o recorte','Recalculate the selection'),t('O motor divide o gasto elegível pelos pares distintos. O replay SQL permite conferir o resultado.','The engine divides eligible spend by distinct pairs. A SQL replay checks the result.'))+'</div></div>',
    t('Os painéis funcionam offline, sem chamadas a modelos de linguagem.','The dashboards run offline without calling a language model.')),
  stack:()=>plate(t('Fontes de dados','Data sources'),t('O que cada fonte pode confirmar?','What can each source confirm?'),
    '<div class="stack">'+codeItem(t('Mídia paga','Paid media'),'Meta, Google, TikTok',t('Cada plataforma informa seus gastos e resultados conforme o objetivo da campanha.','Each platform reports spend and results for the campaign objective.'))+
    codeItem(t('Conversões','Conversions'),'SQL Server',t('Os registros de conversão permitem identificar a pessoa e a iniciativa da inscrição.','Conversion records help identify the person and the initiative behind each registration.'))+
    codeItem(t('Origem','Attribution'),'Marketing Cloud',t('Parâmetros de marketing complementam as evidências de origem disponíveis.','Marketing parameters supplement the available evidence about the source.'))+'</div>',
    t('As regras de cada iniciativa determinam como avaliar a qualificação e a aquisição.','Each initiative has its own rules for assessing qualification and acquisition.')),
  agents:()=>plate(t('Orquestração adaptativa','Adaptive orchestration'),t('Quando dividir o trabalho?','When should work split?'),
    '<div class="workflow"><div>'+item(t('Coordenação','Coordination'),t('Definir o contrato','Set the contract'),t('Delimitar arquivos, critérios e a pergunta de negócio.','Agree on files, criteria and the business question.'))+'</div><div class="fork">'+
    row(t('Texto e narrativa','Copy and narrative'),t('Explicar o problema e o case.','Explain the problem and the case.'))+
    row(t('Interface e código','Interface and code'),t('Implementar e testar o recorte.','Implement and test the selection.'))+'</div><div>'+
    item(t('Integração','Integration'),t('Conferir as entregas','Review the work'),t('Comparar as telas com a API. Se os valores divergirem, isolar o recorte e repetir o teste.','Compare the screens with the API. If values differ, isolate the selection and rerun the test.'))+'</div></div>',
    t('O responsável pelo case decide o aceite visual.','The case owner decides on visual approval.')),
  context:()=>plate(t('Context engineering / Memória operacional','Context engineering / Operational memory'),t('Como retomar uma decisão?','How do you revisit a decision?'),
    '<div class="files">'+file('PROJECT_STATE.md',t('Localizar a versão','Locate the revision'),t('Qual checkpoint está em revisão e o que já foi aceito?','Which checkpoint is under review and what has been approved?'))+
    file('MASTER_SPEC.md',t('Consultar a regra','Read the rule'),t('Quais gastos e pares de pessoa e iniciativa entram no CPL?','Which costs and person–initiative pairs count toward CPL?'))+
    file('EVIDENCE_INDEX.json',t('Conferir a evidência','Check the evidence'),t('Onde estão o manifesto, o teste reproduzível e a revisão?','Where are the manifest, reproducible test and review?'))+'</div>',
    t('Cada referência identifica a decisão, a versão e o limite de acesso.','Each reference identifies the decision, revision and access boundary.')),
  git:()=>plate(t('Controle de versão / Git','Version control / Git'),t('Da branch ao aceite visual.','From branch to visual approval.'),
    '<div class="git-map">'+gitPrint+'<div class="milestones">'+item('main',t('Publicado','Published'),'986459c')+item('branch',t('Revisão','Review'),'codex/portfolio-experience')+
    item(t('candidato','candidate'),t('Validação','Validation'),t('Build, testes e inspeção visual.','Build, tests and visual inspection.'))+
    item(t('após aceite','after approval'),t('Publicação','Release'),t('Integração e publicação manual.','Merge and manual release.'))+'</div></div>',
    t('O trecho tracejado representa uma etapa futura.','The dashed line represents a future step.')),
  roadmap:()=>plate(t('Evolução do case','Case roadmap'),t('Do painel à consulta assistida.','From dashboard to assisted queries.'),
    '<div class="years"><div><strong>2026</strong>'+item(t('Entrega institucional','Institutional delivery'),t('Leitura gerencial','Management reporting'),t('A API em Cloud Run entrega indicadores para consulta no dashboard em CloudPages.','A Cloud Run API serves metrics for the dashboard in CloudPages.'))+'</div><div><strong>2027</strong>'+
    item(t('Proposta','Proposal'),t('Consulta via MCP','Queries via MCP'),t('Avaliar um cliente de leitura e comparar valores e lacunas de cobertura com a API para os mesmos filtros.','Evaluate a read-only client and compare values and coverage gaps with the API under identical filters.'))+'</div></div>',
    t('A demonstração já inclui um adaptador local com dados fictícios.','The demo already includes a local adapter with synthetic data.')),
  adapt:()=>plate(t('Tutoria / Agentic Marketing Data Hub','Guided adaptation / Agentic Marketing Data Hub'),t('O que vale reaproveitar?','What can you reuse?'),
    '<div class="adaptation"><div class="prompt">'+eyebrow(t('Ponto de partida para o agente','Opening prompt for your agent'))+'<blockquote>'+t('“Dois canais atribuem a si a mesma venda do CRM. Como conciliar os registros?”','“My CRM shows one sale. Two channels claim it. Which rule should I use?”')+'</blockquote></div>'+
    lines([[t('Entender a divergência','Explain the discrepancy'),t('Compare o que cada sistema conta, em qual período e com quais chaves.','Compare what each system counts, the time window and the keys it uses.')],[t('Comparar caminhos','Compare options'),t('Avalie com seu agente se o Hub atende ao caso, se basta uma regra ou se outra solução faz mais sentido.','Ask your agent whether the Hub fits, a single rule is enough or another approach would work better.')],[t('Propor um teste','Propose a test'),t('Defina a resposta esperada com dados fictícios e aprove o plano antes de implementar.','Set the expected result with fictional data and approve the plan before implementation.')]])+'</div>',
    t('Dados fictícios · O agente investiga. O código calcula os indicadores.','Fictional data · The agent investigates. Code calculates the metrics.'))
};
function plate(topic, head, body, note) {
  return mast(asset==='adapt' ? hub : ['context','agents','git','engineering'].includes(asset) ? story+' · Sebrae Rio' : caseTitle+' · Sebrae Rio')+'<div class="plate-heading">'+title(topic,head)+'</div><div class="figure">'+body+'</div>'+foot(note);
}
const main = document.querySelector('main');
const name = Object.hasOwn(scenes,asset) || ['social','thumbnail'].includes(asset) ? asset : 'cover';
main.className = name;
main.innerHTML = Object.hasOwn(scenes,name) ? scenes[name]() : cover();
document.title = main.querySelector('h1').innerText.replace(/\n/g,' ');
if (!params.has('export')) {
  const nav=document.createElement('nav');
  nav.setAttribute('aria-label',t('Catálogo de imagens','Image catalog'));
  const titles={
    cover:['Capa','Cover'],sheet:['Planilha','Spreadsheet'],stack:['Fontes','Sources'],
    evolution:['Contagem de leads','Counting leads'],measurement:['Indicadores','Metrics'],
    architecture:['Arquitetura','Architecture'],medallion:['Camadas de dados','Data layers'],
    engineering:['IA e cálculo','AI and calculation'],agents:['Agentes','Agents'],context:['Contexto','Context'],
    git:['Git','Git'],case:['Dashboard','Dashboard'],overview:['01 · Investimento','01 · Spend'],
    objective:['02 · Objetivo','02 · Objective'],results:['03 · Resultados','03 · Results'],
    editions:['Hub','Hub'],adapt:['Tutoria','Tutoring'],
    roadmap:['Proposta 2027','2027 proposal'],social:['Imagem social','Social card'],thumbnail:['Miniatura','Thumbnail']
  };
  for(const [lang,label] of [['pt','Português'],['en','English']]){
    const a=document.createElement('a');
    a.href='?asset='+name+'&lang='+lang;
    a.lang=lang;
    a.textContent=label;
    if(lang===t('pt','en')) a.setAttribute('aria-current','page');
    nav.append(a);
  }
  const select=document.createElement('select');
  select.setAttribute('aria-label',t('Peça','Asset'));
  for(const [key,labels] of Object.entries(titles)) select.add(new Option(t(...labels),key,false,key===name));
  select.onchange=()=>location.search='?asset='+select.value+'&lang='+t('pt','en');
  const save=document.createElement('a');
  save.href=save.download=name+'.'+t('pt','en')+'.png';
  save.textContent=t('Baixar PNG','Download PNG');
  const order=Object.keys(titles);
  function advance(delta) {
    const next=order[(order.indexOf(name)+delta+order.length)%order.length];
    location.search='?asset='+next+'&lang='+t('pt','en');
  }
  for(const delta of [-1,1]){
    const button=document.createElement('button');
    button.textContent=delta<0?t('← Anterior','← Previous'):t('Próxima →','Next →');
    button.onclick=()=>advance(delta);
    if(delta>0) nav.append(select);
    nav.append(button);
  }
  addEventListener('keydown',event=>{
    if(event.target===select||event.altKey||event.ctrlKey||event.metaKey) return;
    if(['ArrowLeft','ArrowRight'].includes(event.key)) advance(event.key==='ArrowRight'?1:-1);
  });
  let start;
  main.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
  main.ontouchend=e=>{
    if(!start||e.touches.length) return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy)) advance(dx<0?1:-1);
    start=null;
  };
  nav.append(save);
  main.before(nav);
}
