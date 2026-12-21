const params = new URLSearchParams(location.search);
const en = params.get('lang') === 'en';
const t = (pt,eng) => en ? eng : pt;
const asset = params.get('asset') || 'cover';
document.documentElement.lang = t('pt-BR','en');
const iconPaths = {
  database:'M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
  link:'M14 7l2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0M10 17l-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0M8 16l8-8',
  chart:'M3 3v18h18M8 16v-4m5 4V6m5 10V9',
  code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  check:'M21 11a9 9 0 1 1-6-8M8 11l4 4 10-11',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  message:'M3 3h18v14H9l-6 5ZM8 8h8m-8 4h4',
  screen:'M2 4h20v13H2Zm10 13v4m-5 0h10'
};
const icon = name => name === 'playwright' ? '<img width="58" height="58" style="display:block;margin-bottom:42px" src="../../node_modules/playwright-core/lib/vite/traceViewer/playwright-logo.svg" alt="Playwright">' : '<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+iconPaths[name]+'"/></svg>';
const logo = '<span class="logo"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><rect y="14" width="6" height="10" rx="2"/><rect x="9" y="7" width="6" height="17" rx="2"/><rect x="18" width="6" height="24" rx="2"/></svg>DataBuilder</span>';
const pair = (...items) => '<div class="pair">'+items.join('')+'</div>';
const steps = (...items) => '<div class="steps">'+items.map(([glyph,title,body]) =>
  '<article>'+icon(glyph)+'<h2>'+title+'</h2><p>'+body+'</p></article>').join('')+'</div>';
const lane = (name, ...items) => '<h2>'+name+'</h2><div class="lane">'+items.map(([title,body]) =>
  '<div><strong>'+title+'</strong><span>'+body+'</span></div>').join('')+'</div>';
const panel = (tag,title,body,number='',style='') => '<article class="'+style+'"><small>'+tag+'</small><h2>'+title+'</h2>'+
  (number?'<strong>'+number+'</strong>':'')+'<p>'+body+'</p></article>';
const screen = (label,name,width) => '<article><h2>'+label+'</h2><img width="'+width+'" style="height:auto" alt="'+label+'" src="../../review/screenshots/'+name+'.png"></article>';
const scenes = {
 architecture:[
  t('Do anúncio ao painel','From ad to dashboard'),
  lane(t('Entrega institucional de 2026','2026 delivery'),
    [t('Mídia + conversões','Ads + conversions'),t('Três canais e CRM','Three channels and CRM')],
    ['Bronze → Silver → Gold',t('Tratamento em SQL e Python','SQL and Python processing')],
    [t('API → painel','API → dashboard'),'Cloud Run → CloudPages'])+
  lane(t('Demonstração pública','Public demo'),
    [t('Gerador sintético','Synthetic generator'),'data/generate.mjs'],
    [t('Motor compartilhado','Shared model'),'data/model.mjs'],
    [t('Duas edições e API','Two editions and API'),t('HTML offline ou Node.js local','Offline HTML or local Node.js')]),
  t('O replay em SQLite confere os cálculos da demonstração.','A SQLite replay checks the demo calculations.')],
 measurement:[
  t('O que entra no denominador?','What goes in the denominator?'),
  pair(panel(t('Mídia · CPR','Advertising · CPR'),t('Resultados Ads','Ad results'),t('R$ 65.599,13 ÷ 13.796 resultados reportados pelas plataformas.','BRL 65,599.13 ÷ 13,796 results reported by ad platforms.'),t('R$ 4,75','BRL 4.75')),
       panel(t('Conversões · CPL consolidado','Conversions · Consolidated CPL'),t('Pares distintos','Distinct pairs'),t('R$ 65.599,13 ÷ 452 pares de pessoa e iniciativa com evidência de mídia paga.','BRL 65,599.13 ÷ 452 person–initiative pairs with evidence of paid media.'),t('R$ 145,13','BRL 145.13'))),
  t('Inscrições · Três canais · Dados sintéticos de 2026','Registrations · Three channels · Synthetic 2026 data')],
 editions:[
  t('Duas formas de investigar a mesma campanha','Two ways to explore the same campaign'),
  pair(screen('Portfolio Edition · Sebrae Rio','executive',1440),screen('Developer Edition · DataBuilder','databuilder-light',1440)),
  t('Portfólio não oficial e não comercial. A licença do ZIP exclui a interface Sebrae.','Unofficial, noncommercial portfolio. The ZIP license excludes the Sebrae interface.')],
 engineering:[
  t('Quem calcula o indicador?','Who calculates the metric?'),
  pair(panel(t('IA · probabilístico','AI · probabilistic'),t('Formular uma hipótese','Frame a hypothesis'),t('“O CPL mudou porque entrou outro canal?” Um assistente pode sugerir filtros e explicar como conferir a hipótese.','“Did CPL change when we added another channel?” An assistant can suggest filters and explain how to check.')),
       panel(t('Código · determinístico','Code · deterministic'),t('Recalcular o recorte','Recalculate the selection'),t('O motor seleciona o gasto elegível, reúne pares distintos e divide os valores. O SQL permite repetir a conta.','The model selects eligible spend, counts distinct pairs and divides the values. SQL provides an independent check.'))),
  t('Os painéis funcionam sem chamadas a modelos de linguagem.','Both dashboards run without calling a language model.')],
 medallion:[
  t('Como um registro vira indicador','How a record becomes a metric'),
  steps(['database','Bronze',t('Preserva as extrações de mídia e de conversões com sua origem.','Keeps snapshots of ad and conversion data with their source.')],
        ['link','Silver',t('Reconcilia a campanha e a iniciativa com as evidências de conversão.','Matches campaign and initiative records to conversion evidence.')],
        ['chart','Gold',t('Entrega à API os agregados adequados ao recorte solicitado.','Serves the API with aggregates for the requested selection.')]),
  t('Arquitetura Medallion · Entrega institucional de 2026','Medallion architecture · 2026 delivery')],
 stack:[
  t('O que roda na demonstração','Inside the demo'),
  steps(['screen',t('Interfaces','Interfaces'),t('HTML, CSS e SVG na Portfolio. React, shadcn/ui e Tailwind CSS na DataBuilder.','HTML, CSS and SVG in Portfolio. React, shadcn/ui and Tailwind CSS in DataBuilder.')],
        ['code',t('Motor de cálculo','Calculation engine'),t('O navegador e a API Node.js executam o mesmo módulo JavaScript.','The browser and the Node.js API run the same JavaScript module.')],
        ['playwright',t('Verificação','Verification'),t('Python e SQLite para repetir a conta. Playwright para conferir as telas.','Python and SQLite to replay calculations. Playwright to check the screens.')]),
  t('Vite empacota a Developer Edition em um único arquivo HTML.','Vite bundles Developer Edition into one HTML file.')],
 agents:[
  t('Quando dividir o trabalho entre agentes?','When should agents split the work?'),
  lane(t('Tarefas independentes desta revisão','Independent work in this review'),
    [t('Coordenação','Coordination'),t('Delimita arquivos e critérios','Sets file boundaries and criteria')],
    [t('Texto e interface','Copy and interface'),t('Em paralelo, com o mesmo contrato','In parallel under one contract')],
    [t('Integração','Integration'),t('Portal, imagens e testes','Portal, images and tests')])+
  lane(t('Se uma verificação falhar','If a check fails'),
    [t('Localizar','Locate'),t('Isolar o recorte afetado','Isolate the affected selection')],
    [t('Corrigir','Correct'),t('Revisar a camada responsável','Review the responsible layer')],
    [t('Repetir','Retest'),t('Comparar as duas telas e a API','Compare both screens and the API')]),
  t('O aceite visual cabe ao responsável pelo case.','The case owner reviews the visual result.')],
 context:[
  t('Como retomar uma decisão sobre CPL','Revisiting a CPL decision'),
  steps(['book',t('Estado','State'),t('PROJECT_STATE.md identifica o checkpoint e o que já foi aceito.','PROJECT_STATE.md identifies the checkpoint and previous approvals.')],
        ['code',t('Contrato','Contract'),t('MASTER_SPEC.md registra quais gastos e quais pares entram no cálculo.','MASTER_SPEC.md defines which costs and pairs count towards CPL.')],
        ['check',t('Evidência','Evidence'),t('EVIDENCE_INDEX.json aponta para o manifesto, os testes e a revisão.','EVIDENCE_INDEX.json points to the manifest, tests and review.')]),
  t('Registre a decisão, a versão e o limite de acesso.','Record the decision, revision and access boundary.')],
 git:[
  t('Da branch ao aceite visual','From branch to visual review'),
  '<div class="branch"><svg viewBox="0 0 1456 168" aria-hidden="true"><path stroke="#40607a" stroke-width="4" d="M22 33H1420"/><path d="M22 33C250 33 202 121 397 121H770" fill="none" stroke="#5ff4d4" stroke-width="5"/><path d="M770 121C950 121 945 33 1147 33H1420" fill="none" stroke="#bea8ff" stroke-dasharray="12 12" stroke-width="5"/><g fill="#5ff4d4"><circle cx="22" cy="33" r="15"/><circle cx="397" cy="121" r="15"/><circle cx="770" cy="121" r="15"/><circle cx="1147" cy="33" r="15" fill="#bea8ff"/></g></svg>'+
  [['main','986459c'],[t('Branch','Branch'),'codex/portfolio-experience'],[t('Candidato','Candidate'),t('Build, testes e revisão humana','Build, tests and human review')],[t('Após aceite','After approval'),t('Integração e publicação manual','Merge and manual release')]].map(([a,b])=>'<section><h2>'+a+'</h2><p>'+b+'</p></section>').join('')+'</div>',
  t('A linha tracejada indica uma etapa futura.','The dashed line indicates a future step.')],
 roadmap:[
  t('Onde a IA poderia entrar?','Where could AI fit?'),
  pair(panel(t('2026 · entregue','2026 · delivered'),t('Painel gerencial','Management dashboard'),t('As camadas de dados alimentam uma API em Cloud Run. A equipe consulta os indicadores em CloudPages.','The data layers feed a Cloud Run API. The team reviews metrics in CloudPages.')),
       panel(t('2027 · proposta','2027 · proposal'),t('Consulta assistida','Assisted queries'),t('Avaliar um cliente MCP de leitura. Testar se valores e lacunas de cobertura coincidem com a API para os mesmos filtros.','Evaluate a read-only MCP client. Check that values and coverage gaps match the API under identical filters.'),'','plan')),
  t('A demonstração inclui um adaptador local com dados fictícios.','The demo includes a local adapter with synthetic data.')]
};
const main = document.querySelector('main');
main.className = asset;
const intro = ['cover','social'].includes(asset);
const [title,content,note] = intro ? ['Agentic Marketing Data Hub',null,'Alexandre Carvalho Ribeiro Costa'] : scenes[asset];
document.title=title;
const hero = '<div class="hero"><h1>Agentic Marketing<br><b>Data Hub</b></h1><p>'+t('Da mídia paga ao custo por lead','From paid media to cost per lead')+'</p></div><img class="art" src="hub.svg" alt="">';
main.innerHTML='<header>'+logo+'<span>'+(intro?t('Portfólio de Marketing Analytics','Marketing Analytics portfolio'):'Agentic Marketing Data Hub')+'</span></header>'+
  (intro?hero:'<h1>'+title+'</h1><div class="scene">'+content+'</div>')+
  '<footer>'+note+'</footer>';
