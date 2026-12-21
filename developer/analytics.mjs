import {makeModel} from '../data/model.mjs';

export const dimensions = {
  platform: 'Plataforma', account: 'Conta', type: 'Tipo de iniciativa',
  initiative: 'Iniciativa', objective: 'Objetivo', funding: 'Origem do recurso', campaign: 'Campanha',
};
export const channels = ['Meta Ads', 'Google Ads', 'TikTok Ads'];
export const dateRange = {start: '2026-01-01', end: '2026-12-31'};
const children = {platform: ['account', 'campaign'], account: ['campaign'],
  type: ['initiative', 'campaign'], initiative: ['campaign']};

export const indicators = {
  spend: ['Investimento', 'money', 'Gasto de mídia no período, em reais.'],
  imp: ['Impressões', 'count', 'Impressões registradas nos fatos selecionados.'],
  native: ['Cliques nativos', 'count', 'Cliques observados segundo a definição de cada plataforma.'],
  nativeCpc: ['CPC nativo', 'money', 'Investimento dividido pelos cliques nativos.'],
  nativeCtr: ['CTR nativo', 'percent', 'Cliques nativos por cem impressões.'],
  clicks: ['Cliques no link', 'count', 'Exige cobertura integral no recorte. Disponível em Meta Ads.'],
  ctr: ['CTR no link', 'percent', 'Cliques no link por cem impressões.'],
  cpc: ['CPC no link', 'money', 'Investimento dividido pelos cliques no link observados.'],
  cpm: ['CPM', 'money', 'Investimento por mil impressões.'],
  engagement: ['Engajamentos', 'count', 'Interações registradas em cada anúncio.'],
  video: ['Visualizações de vídeo', 'count', 'Disponível se todo o recorte mede vídeo.'],
  reach: ['Alcance', 'count', 'Disponível para uma observação. O alcance não é somado entre anúncios.'],
  frequency: ['Frequência', 'decimal', 'Impressões divididas pelo alcance da observação.'],
  result: ['Resultados Ads', 'count', 'Exige resultados de um mesmo objetivo e cobertura no recorte.'],
  cpr: ['CPR', 'money', 'Investimento dividido pelos resultados comparáveis do recorte.'],
  leads: ['Leads únicos', 'count', 'União dos pares distintos de pessoa sintética e iniciativa no recorte.'],
  leadsLinked: ['Leads vinculados', 'count', 'Pares distintos com pelo menos uma referência de campanha aceita.'],
  leadsAdditional: ['Leads adicionais', 'count', 'Pares pagos da seleção fora da união vinculada.'],
  cpl: ['CPL vinculado', 'money', 'Investimento dos fatos com vínculo aceito dividido pelos pares vinculados.'],
  cplConsolidated: ['CPL consolidado', 'money', 'Investimento de inscrição e captação dividido pelos pares pagos distintos.'],
};
const brl = new Intl.NumberFormat('pt-BR', {style: 'currency', currency: 'BRL'});
const decimal = new Intl.NumberFormat('pt-BR', {maximumFractionDigits: 2});
const compact = new Intl.NumberFormat('pt-BR', {notation: 'compact', maximumFractionDigits: 1});
const percent = new Intl.NumberFormat('pt-BR', {style: 'percent', maximumFractionDigits: 1});
const monthLabel = new Intl.DateTimeFormat('pt-BR', {month: 'short', timeZone: 'UTC'});
export const money = value => value == null ? '—' : brl.format(value / 100);
export const portion = percent.format;
export const shortNumber = compact.format;
export const monthName = month => monthLabel.format(new Date(month + '-01T12:00:00Z')).replace('.', '');
export function formatValue(key, value) {
  if (value == null) return '—';
  const kind = indicators[key][1];
  if (kind === 'money') return money(value);
  if (kind === 'percent') return percent.format(value / 100);
  return decimal.format(value);
}

function group(items, by) {
  const groups = new Map();
  for (const item of items) {
    const key = by(item);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  return groups;
}

export function createExplorer(snapshot) {
  const model = makeModel(snapshot);
  const campaigns = new Map(snapshot.campaigns.map(campaign => [campaign.id, campaign]));
  return {
    view(scope) {
      const {list, rows} = model.select(scope);
      const byCampaign = group(rows, row => row.id);
      const total = model.measure(rows);
      const campaignsInScope = list.filter(campaign => byCampaign.has(campaign.id));
      const breakdown = dimension => [...group(rows, row => campaigns.get(row.id)[dimension])]
        .map(([label, facts]) => ({label, metrics: model.measure(facts),
          campaigns: new Set(facts.map(row => row.id)).size}))
        .sort((a, b) => b.metrics.spend - a.metrics.spend || a.label.localeCompare(b.label, 'pt-BR'));
      return {
        total,
        series: [...group(rows, row => row.date.slice(0, 7))]
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([month, facts]) => ({month, ...model.measure(facts)})),
        rows: campaignsInScope.map(campaign => ({...campaign, metrics: model.measure(byCampaign.get(campaign.id))})),
        ads: snapshot.ads.filter(ad => byCampaign.has(ad.campaignId))
          .map(ad => ({...ad, campaign: campaigns.get(ad.campaignId)})),
        breakdown,
      };
    },
    options(scope, dimension) {
      const filters = {...scope};
      for (const key of [dimension, ...(children[dimension] ?? [])]) delete filters[key];
      const {list, rows} = model.select(filters);
      const observed = new Set(rows.map(row => row.id));
      const available = list.filter(campaign => observed.has(campaign.id));
      return dimension === 'campaign'
        ? available.map(campaign => ({value: campaign.id, label: campaign.name}))
        : [...new Set(available.map(campaign => campaign[dimension]))]
          .sort((a, b) => a.localeCompare(b, 'pt-BR'))
          .map(value => ({value, label: value}));
    },
  };
}

export function setFacet(scope, key, value) {
  const next = {...scope, [key]: value};
  for (const descendant of children[key] ?? []) delete next[descendant];
  if (Object.hasOwn(dimensions, key) && key !== 'campaign') delete next.campaign;
  return next;
}

export function exportMonthly(series) {
  const fields = ['spend', 'imp', 'native', 'clicks', 'leads', 'cpr', 'cpl', 'cplConsolidated'];
  const header = ['mes', 'investimento_centavos', 'impressoes', 'cliques_nativos', 'cliques_link',
    'leads_unicos', 'cpr_centavos', 'cpl_vinculado_centavos', 'cpl_consolidado_centavos'];
  return [header.join(','), ...series.map(row =>
    [row.month, ...fields.map(key => row[key] ?? '')].join(','))].join('\n') + '\n';
}
