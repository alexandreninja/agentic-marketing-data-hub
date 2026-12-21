import {locale, t} from './locale.mjs';
import {makeModel} from '../data/model.mjs';

export const dimensions = {
  platform: t('Plataforma', 'Platform'), account: t('Conta', 'Account'), type: t('Tipo de iniciativa', 'Initiative type'),
  initiative: t('Iniciativa', 'Initiative'), objective: t('Objetivo', 'Objective'), funding: t('Origem do recurso', 'Funding source'), campaign: t('Campanha', 'Campaign'),
};
export const channels = ['Meta Ads', 'Google Ads', 'TikTok Ads'];
export const dateRange = {start: '2026-01-01', end: '2026-12-31'};
const children = {platform: ['account', 'campaign'], account: ['campaign'],
  type: ['initiative', 'campaign'], initiative: ['campaign']};

export const indicators = {
  spend: [t('Investimento', 'Spend'), 'money', t('Gasto de mídia no período, em reais.', 'Media spend during the selected period, in Brazilian reais.')],
  imp: [t('Impressões', 'Impressions'), 'count', t('Impressões registradas nos fatos selecionados.', 'Impressions recorded in the selected observations.')],
  native: [t('Cliques nativos', 'Native clicks'), 'count', t('Cliques observados segundo a definição de cada plataforma.', 'Clicks according to each platform’s definition.')],
  nativeCpc: [t('CPC nativo', 'Native CPC'), 'money', t('Investimento dividido pelos cliques nativos.', 'Spend divided by native clicks.')],
  nativeCtr: [t('CTR nativo', 'Native CTR'), 'percent', t('Cliques nativos por cem impressões.', 'Native clicks per hundred impressions.')],
  clicks: [t('Cliques no link', 'Link clicks'), 'count', t('Exige cobertura integral no recorte. Disponível em Meta Ads.', 'Requires complete coverage across the selection. Available for Meta Ads.')],
  ctr: [t('CTR no link', 'Link CTR'), 'percent', t('Cliques no link por cem impressões.', 'Link clicks per hundred impressions.')],
  cpc: [t('CPC no link', 'Link CPC'), 'money', t('Investimento dividido pelos cliques no link observados.', 'Spend divided by observed link clicks.')],
  cpm: ['CPM', 'money', t('Investimento por mil impressões.', 'Spend per thousand impressions.')],
  engagement: [t('Engajamentos', 'Engagements'), 'count', t('Interações registradas em cada anúncio.', 'Interactions recorded for each ad.')],
  video: [t('Visualizações de vídeo', 'Video views'), 'count', t('Disponível se todo o recorte mede vídeo.', 'Available when video is measured throughout the selection.')],
  reach: [t('Alcance', 'Reach'), 'count', t('Disponível para uma observação. O alcance não é somado entre anúncios.', 'Available for a single observation. Reach is not added across ads.')],
  frequency: [t('Frequência', 'Frequency'), 'decimal', t('Impressões divididas pelo alcance da observação.', 'Impressions divided by reach for the observation.')],
  result: [t('Resultados Ads', 'Ad results'), 'count', t('Exige resultados de um mesmo objetivo e cobertura no recorte.', 'Requires results for one objective and coverage across the selection.')],
  cpr: ['CPR', 'money', t('Investimento dividido pelos resultados comparáveis do recorte.', 'Spend divided by comparable results for this selection.')],
  leads: [t('Leads únicos', 'Unique leads'), 'count', t('União dos pares distintos de pessoa sintética e iniciativa no recorte.', 'Count of distinct synthetic person–initiative pairs in the selection.')],
  leadsLinked: [t('Leads vinculados', 'Linked leads'), 'count', t('Pares distintos com pelo menos uma referência de campanha aceita.', 'Distinct pairs with at least one accepted campaign reference.')],
  leadsAdditional: [t('Leads adicionais', 'Additional leads'), 'count', t('Pares pagos da seleção fora da união vinculada.', 'Paid pairs in the selection outside the set of linked pairs.')],
  cpl: [t('CPL vinculado', 'Linked CPL'), 'money', t('Investimento dos fatos com vínculo aceito dividido pelos pares vinculados.', 'Spend from observations with an accepted link divided by the number of linked pairs.')],
  cplConsolidated: [t('CPL consolidado', 'Consolidated CPL'), 'money', t('Investimento de inscrição e captação dividido pelos pares pagos distintos.', 'Spend on registration and lead generation divided by the number of distinct paid pairs.')],
};
const brl = new Intl.NumberFormat(locale, {style: 'currency', currency: 'BRL'});
const decimal = new Intl.NumberFormat(locale, {maximumFractionDigits: 2});
const compact = new Intl.NumberFormat(locale, {notation: 'compact', maximumFractionDigits: 1});
const percent = new Intl.NumberFormat(locale, {style: 'percent', maximumFractionDigits: 1});
const monthLabel = new Intl.DateTimeFormat(locale, {month: 'short', timeZone: 'UTC'});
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
