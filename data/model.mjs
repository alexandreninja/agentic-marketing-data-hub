const sumFields = ['spend', 'imp', 'native', 'engagement'];
const ratio = (numerator, denominator, factor = 1) =>
  numerator == null || !denominator ? null : numerator * factor / denominator;

export function makeModel(dataset) {
  const campaigns = new Map(dataset.campaigns.map(c => [c.id, c]));
  const facts = new Map(dataset.facts.map(f => [f.factId, f]));
  const utms = new Map(dataset.campaigns.map(c => [utmKey(c.utm), c.id]));
  const byFact = new Map();
  function utmKey(utm) {
    return [utm.source, utm.medium, utm.campaign].join('/');
  }
  for (const event of dataset.conversions) {
    const fact = facts.get(event.factId);
    const campaign = campaigns.get(fact?.id);
    if (!campaign || campaign.initiativeId !== event.initiativeId) continue;
    const relation = event.campaignRef ? 'linked' : 'additional';
    const attributed = event.campaignRef ?? utms.get(utmKey(event.utm));
    if (attributed !== campaign.id) continue;
    const entries = byFact.get(fact.factId) ?? [];
    entries.push({pair: event.person + '/' + event.initiativeId, relation});
    byFact.set(fact.factId, entries);
  }

  function measure(rows) {
    const observations = rows.length;
    const totals = Object.fromEntries(sumFields.map(key => [key, observations
      ? rows.reduce((total, row) => total + row[key], 0) : null]));
    const covered = key => observations && rows.every(r => r[key] != null)
      ? rows.reduce((total, r) => total + r[key], 0) : null;
    const clicks = covered('clicks');
    const video = covered('video');
    const kinds = new Set(rows.map(row => campaigns.get(row.id).objectiveKey));
    const result = kinds.size === 1 ? covered('result') : null;
    const leadRows = rows.filter(row => ['registration', 'lead'].includes(campaigns.get(row.id).objectiveKey));
    const linked = new Set();
    const observed = new Set();
    let linkedSpend = 0;
    let paidSpend = 0;
    for (const row of leadRows) {
      paidSpend += row.spend;
      const accepted = byFact.get(row.factId) ?? [];
      if (accepted.some(event => event.relation === 'linked')) linkedSpend += row.spend;
      for (const event of accepted) {
        observed.add(event.pair);
        if (event.relation === 'linked') linked.add(event.pair);
      }
    }
    const leadCoverage = leadRows.length > 0;
    const reach = observations === 1 ? rows[0].reach : null;
    return {
      ...totals, observations, clicks, result, video, reach,
      resultLabel: kinds.size === 1 ? campaigns.get(rows[0].id).objective : null,
      cprInvestment: result != null ? totals.spend : null, cprResults: result,
      cpr: ratio(totals.spend, result),
      leads: leadCoverage ? observed.size : null,
      leadsLinked: leadCoverage ? linked.size : null,
      leadsAdditional: leadCoverage ? observed.size - linked.size : null,
      cplLinkedLeads: leadCoverage ? linked.size : null,
      cplConsolidatedLeads: leadCoverage ? observed.size : null,
      attributableInvestment: leadCoverage ? paidSpend : null,
      cplLinkedInvestment: leadCoverage ? linkedSpend : null,
      cplConsolidatedInvestment: leadCoverage ? paidSpend : null,
      cpl: ratio(linkedSpend, linked.size),
      cplConsolidated: ratio(paidSpend, observed.size),
      nativeCpc: ratio(totals.spend, totals.native),
      nativeCtr: ratio(totals.native, totals.imp, 100),
      cpc: ratio(totals.spend, clicks),
      ctr: ratio(clicks, totals.imp, 100),
      cpm: ratio(totals.spend, totals.imp, 1000),
      frequency: ratio(totals.imp, reach),
    };
  }
  function select({start, end, ...filters}) {
    const list = dataset.campaigns.filter(c => Object.entries(filters).every(([key, value]) =>
      !value || c[key === 'campaign' ? 'id' : key] === value));
    const ids = new Set(list.map(c => c.id));
    return {list, rows: dataset.facts.filter(f => ids.has(f.id) && f.date >= start && f.date <= end)};
  }
  return {measure, select};
}
