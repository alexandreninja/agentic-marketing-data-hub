// Build-time translation keeps each page readable before JavaScript runs.
const copy = {
  'Dashboard Gerencial 2026 · Plataforma de Gestão de Tráfego do Sebrae Rio':'2026 Management Dashboard · Sebrae Rio Paid Media Management Platform',
  'Explore campanhas, investimentos e conversões por iniciativa na Plataforma de Gestão de Tráfego do Sebrae Rio. Demonstração com dados sintéticos.':'Explore spend, campaigns and conversions by initiative in the Sebrae Rio paid media dashboard. Demo with synthetic data.',
  'Ir para o dashboard':'Skip to dashboard',
  'Marketing e Comunicação':'Marketing and Communications',
  'Principal':'Main',
  'Metodologia':'Methodology',
  'Criar meu painel':'Build my dashboard',
  'Usar tema escuro':'Use dark theme',
  'Plataforma de Gestão de Tráfego':'Paid Media Management Platform',
  'Dashboard<br>Gerencial <em>2026</em>':'Management<br>Dashboard <em>2026</em>',
  'Quanto foi investido em cada iniciativa? Compare campanhas do Google Ads, Meta Ads e TikTok Ads e confira quais conversões vieram de mídia paga.':'How much did each initiative cost? Compare Google Ads, Meta Ads and TikTok Ads campaigns and see which conversions came from paid media.',
  'Explorar o dashboard':'Explore the dashboard',
  'HTML offline':'Offline HTML',
  'Demonstração não oficial e não comercial com dados sintéticos.':'Unofficial, noncommercial demo with synthetic data.',
  'Layouts do painel do Sebrae Rio':'Sebrae Rio dashboard layouts',
  'Ampliar painel do Sebrae Rio':'Enlarge Sebrae Rio dashboard',
  'Painel gerencial no layout Executive':'Management dashboard in the Executive layout',
  'Painel gerencial no layout Movimento':'Management dashboard in the Motion layout',
  'Painel gerencial no layout Atlântico':'Management dashboard in the Atlantic layout',
  '>Movimento</button>':'>Motion</button>',
  '>Atlântico</button>':'>Atlantic</button>',
  'Escolher layout da prévia':'Choose a preview layout',
  'Ampliar prévia do Hub':'Enlarge Hub preview',
  'Ampliar prévia':'Enlarge preview',
  'A decisão de marketing':'Marketing decisions',
  'Quantos leads chegaram pelos três canais?':'How many leads came from the three channels?',
  'Uma pessoa pode responder a mais de um anúncio da mesma iniciativa. Somar os leads de cada canal contaria essa pessoa mais de uma vez.':'One person may respond to ads on several channels for the same initiative. Adding channel totals would count that person more than once.',
  'No painel, cada combinação de pessoa e iniciativa conta uma vez. Mude os canais para ver a diferença.':'The dashboard counts each person and initiative pair once. Change the channel selection to see the difference.',
  'Como isso afeta o custo por lead?':'How does this affect cost per lead?',
  'Contar leads repetidos faz o custo parecer menor. Para calcular o CPL consolidado, o painel divide o investimento em inscrição e captação pelos pares distintos com evidência de mídia paga. Sem um denominador válido, o painel mostra um traço.':'Counting a lead twice makes the cost look lower. For consolidated CPL, the dashboard divides registration and acquisition spend by the number of distinct pairs with evidence of paid media. A dash indicates a missing or invalid denominator.',
  'Conferir os cálculos':'Check the calculations',
  'Combine os canais':'Select channels',
  'Base sintética de 2026 · Uma pessoa pode participar de várias iniciativas.':'Synthetic 2026 data · One person can participate in several initiatives.',
  'Engenharia compartilhada':'Shared engineering',
  'Quer construir sua própria solução de <em>Marketing Intelligence?</em>':'Want to build your own <em>marketing intelligence solution?</em>',
  'O Hub é a versão independente da engenharia de mensuração desenvolvida para o Sebrae Rio. O pacote reúne um painel em React, o motor de cálculo e uma API local de leitura.':'The Hub is a standalone version of the measurement system developed for Sebrae Rio. The package includes a React dashboard, the calculation engine and a local read-only API.',
  'Experimentar o Hub':'Try the Hub',
  'Como adaptar para minha equipe?':'How can I adapt it for my team?',
  'Comece pela base sintética e rode os testes do ZIP. Personalize cores e componentes. Para conectar outra fonte, implemente um adaptador e valide unidades, cobertura e deduplicação. Os modelos de infraestrutura exigem configuração própria.':'Start with the synthetic data and run the tests in the ZIP. Customize colors and components. To connect another source, implement an adapter and check units, coverage and deduplication. The infrastructure templates require configuration.',
  'Um agente de IA pode ajudar a mapear campos e revisar os testes. O cálculo continua em código e o painel roda sem IA.':'An AI agent can help map fields and review tests. Code calculates the metrics and the dashboard runs without AI.',
  'Código reutilizável · ZIP':'Source code · ZIP',
  'Tutoria com IA':'AI-assisted guide',
  'Visão geral do Agentic Marketing Data Hub com dados sintéticos':'Agentic Marketing Data Hub overview with synthetic data',
  'GitHub do autor':"Author’s GitHub",
  'Documentação':'Documentation',
  'Topo':'Back to top',
  'Fechar prévia':'Close preview',
  'Arraste para os lados ou use as setas para ver o painel.':'Swipe sideways or use the arrow keys to explore the dashboard.',
  'Imagem ampliada com rolagem':'Scrollable enlarged preview',
  './case.html':'./case.en.html',
  './agentic-marketing-data-hub.html':'./dashboard.en.html',
  'plataforma-gestao-trafego.html':'paid-media-dashboard.en.html',
  './databuilder.html':'./hub.en.html',
  'agentic-marketing-data-hub-demo.html':'agentic-marketing-data-hub-demo.en.html',
  './developer/':'./developer/?lang=en',
  'docs/guide.md#indicadores':'docs/guide.en.md#metrics',
  'docs/guide.md#tutoria':'docs/guide.en.md#tutoring',
  'tree/codex/portfolio-experience#readme':'blob/codex/portfolio-experience/README.en.md'
};
const frame = {
  'Demonstração da Plataforma de Gestão de Tráfego do Sebrae Rio':'Sebrae Rio paid media management dashboard demo',
  'Plataforma de Gestão de Tráfego · Sebrae Rio':'Paid Media Management Platform · Sebrae Rio',
  'Voltar ao portfólio':'Back to portfolio',
  'Portfólio':'Portfolio',
  './index.html#case':'./index.en.html#case',
  './agentic-marketing-data-hub.html':'./dashboard.en.html',
  'plataforma-gestao-trafego.html':'paid-media-dashboard.en.html',
  'HTML offline':'Offline HTML'
};
export function localize(template,english,isFrame=false) {
  if (english) {
    template=template.replace('lang="pt-BR"','lang="en"');
    for(const [key,value] of Object.entries(isFrame?frame:copy)) {
      if(!template.includes(key)) throw new Error('Missing source text: '+key);
      template=template.replaceAll(key,value);
    }
  }
  const name=isFrame?'case':'index';
  const link=(lang,text,file,current)=>'<a lang="'+lang+'" hreflang="'+lang+'" href="./'+file+'.html"'+
    (current?' aria-current="page"':'')+'>'+text+'</a>';
  return template.replace('<!-- LANGUAGES -->','<div class="languages" role="group" aria-label="'+(english?'Language':'Idioma')+'">'+
    link('pt-BR','Português',name,!english)+link('en','English',name+'.en',english)+'</div>');
}
