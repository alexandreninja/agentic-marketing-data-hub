const demoMode = true;
const cs = dataset.campaigns;
const model = makeModel(dataset);
const campaignById = new Map(cs.map(c => [c.id, c]));
const scenario = new URLSearchParams(location.search).get('scenario');
const simulation = scenario === 'slow';
const rows = list => model.select({start: S.start, end: S.end}).rows
  .filter(row => list.some(campaign => campaign.id === row.id));
const sum = rs => model.measure(rs);

function simulate(ms, signal) {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    const abort = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort);
      resolve();
    }, ms);
    signal.addEventListener('abort', abort, {once: true});
  });
}

async function fetchView(scope, progress, signal, first) {
  const filters = Object.fromEntries(keys.map(key => [key, scope[key]]));
  progress('Simulação local · organizando campanhas', 0, 3);
  if (first || simulation) await simulate(simulation ? 700 : 210, signal);
  const {list, rows: facts} = model.select({start: scope.start, end: scope.end, ...filters});
  progress('Simulação local · calculando indicadores', 1, 3);
  if (first || simulation) await simulate(simulation ? 700 : 130, signal);
  const ids = new Set(facts.map(fact => fact.id));
  const pieces = scope.page === 'creatives' ? dataset.ads
    .filter(ad => ids.has(ad.campaignId))
    .map(ad => {
      const c = campaignById.get(ad.campaignId);
      return {c, ad, name: c.name + ' · peça ' + (ad.variant + 1),
        description: 'Criativo fictício · ' + c.objective + ' · ' + ad.utm.source + ' / ' +
          ad.utm.medium + ' / ' + ad.utm.campaign + ' / ' + ad.utm.content};
    }) : [];
  progress('Simulação local · preparando o painel', 2, 3);
  if (first || simulation) await simulate(simulation ? 650 : 80, signal);
  progress('Painel pronto', 3, 3);
  return {
    pieces, exportable: list.length > 0 && facts.length > 0,
    sources: ['Demonstração pessoal, não oficial e não comercial. Dados integralmente sintéticos. Os números não representam resultados institucionais.',
      'Os ativos da edição de portfólio não são licenciados para reutilização.',
      'As etapas de consulta simulam a comunicação com o backend. O cálculo acontece neste navegador.'],
  };
}

async function coverageInfo() {
  return 'Série simulada de janeiro a dezembro de 2026. Cliques no link disponíveis em Meta Ads. ' +
    'Resultados de objetivos diferentes são exibidos separadamente. Alcance usa uma única observação.';
}

async function reference({c, ad}, retry, signal) {
  if (simulation) await simulate(350, signal);
  const palette = ad.variant ? ['#e5f1ff', '#0b2574'] : ['#0b2574', '#fff'];
  const words = c.initiative.split(' ');
  const first = words.splice(0, Math.ceil(words.length / 2)).join(' ');
  const second = words.join(' ');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 520">' +
    '<rect width="780" height="520" fill="' + palette[0] + '"/>' +
    '<path d="M585 45L741 136 650 291 494 201Z" fill="#65b7fb" opacity=".35"/>' +
    '<circle cx="670" cy="312" r="105" fill="none" stroke="#65b7fb" stroke-width="12"/>' +
    '<g font-family="Arial" font-weight="bold" fill="' + palette[1] + '">' +
    '<text x="42" y="65" font-size="19" letter-spacing="3">PEÇA FICTÍCIA</text>' +
    '<text x="42" y="185" font-size="43">' + esc(first) + '</text>' +
    '<text x="42" y="239" font-size="43">' + esc(second) + '</text>' +
    '<rect x="42" y="380" width="255" height="65" rx="32" fill="#2542b0"/>' +
    '<text x="75" y="422" font-size="25" fill="white">' +
    (ad.variant ? 'Saiba mais' : 'Conheça a iniciativa') + ' →</text></g></svg>';
  return {href: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)};
}

async function download() {
  const byMonth = new Map();
  for (const row of rows(selection())) {
    const month = row.date.slice(0, 7);
    byMonth.set(month, (byMonth.get(month) ?? 0) + row.spend);
  }
  const lines = [...byMonth].sort().map(([month, spend]) => month + ',' + spend);
  const url = URL.createObjectURL(new Blob(['mes,investimento_centavos\n' + lines.join('\n') + '\n'],
    {type: 'text/csv;charset=utf-8'}));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'investimento-sintetico.csv';
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
