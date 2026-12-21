// All names and records originate here. The calendar is a simulation fixture.
export const DEFAULT_SEED = 814713;
export const YEAR = 2026;
export const OBJECTIVES = {
  registration: 'Inscrições',
  lead: 'Leads na plataforma',
  visit: 'Visitas à página',
  video: 'Visualizações de vídeo',
  engagement: 'Engajamentos',
};

export function generate(seed = DEFAULT_SEED) {
  if (!Number.isInteger(seed) || seed < 1 || seed > 2147483646) {
    throw new RangeError('Seed must be an integer between 1 and 2147483646');
  }
  let state = seed;
  function between(min, max) {
    state = (state * 48271) % 2147483647;
    return min + (state % (max - min + 1));
  }
  const initiatives = [
    ['Mercado da Lua de Papel', 'Eventos', 'registration'],
    ['Bolsa Semente de Vidro', 'Editais', 'registration'],
    ['Rota do Farol Lilás', 'Jornadas', 'lead'],
    ['Ateliê de Nuvens Quadradas', 'Produtos', 'lead'],
    ['Oficina do Relógio de Maré', 'Jornadas', 'visit'],
    ['Vitrine do Jardim de Cobre', 'Iniciativas', 'video'],
    ['Círculo da Ponte de Âmbar', 'Iniciativas', 'engagement'],
    ['Feira das Lanternas Verdes', 'Eventos', 'registration'],
  ];
  const platforms = ['Meta Ads', 'Google Ads', 'TikTok Ads'];
  const campaigns = [];
  const ads = [];
  const facts = [];
  const conversions = [];
  for (const [index, [initiative, type, objectiveKey]] of initiatives.entries()) {
    const initiativeId = 'init-' + (index + 1);
    const start = index % 5;
    const end = Math.min(11, start + 4 + between(0, 3));
    for (const [channel, platform] of platforms.entries()) {
      const id = 'camp-' + (campaigns.length + 1);
      const utm = {
        source: ['meta', 'google', 'tiktok'][channel],
        medium: ['paid_social', 'cpc', 'paid_social'][channel],
        campaign: 'demo-' + id,
      };
      const suffix = ['Descoberta', 'Intenção', 'Alcance'][channel];
      campaigns.push({
        id, initiativeId, initiative, type, platform, objectiveKey, utm,
        name: initiative + ' · ' + suffix,
        account: 'Conta ' + (index % 2 ? 'Aurora' : 'Horizonte') + ' · ' + platform,
        funding: ['Orçamento piloto', 'Fundo fictício'][index % 2],
        objective: OBJECTIVES[objectiveKey], start, end,
      });
      const bid = between(120, 360);
      for (let creative = 0; creative < 2; creative++) {
        const adId = id + '-ad-' + (creative + 1);
        ads.push({id: adId, campaignId: id, variant: creative, utm: {...utm, content: adId}});
        for (let month = start; month <= end; month++) {
          for (const day of [3, 8, 13, 18, 23, 28]) {
            const date = new Date(Date.UTC(YEAR, month, day)).toISOString().slice(0, 10);
            const spend = bid * between(14, 53);
            const imp = Math.floor(spend * between(16, 53) / 100);
            const link = Math.floor(imp * between(15, 75) / 1000);
            const native = link + Math.floor(imp * between(4, 20) / 1000);
            const video = objectiveKey === 'video' ? Math.floor(imp * between(19, 43) / 100) : null;
            const engagement = Math.floor(imp * between(15, 65) / 1000);
            const result = {video, engagement, visit: Math.floor(link * 0.79),
              registration: Math.floor(link * 0.14), lead: Math.floor(link * 0.23)}[objectiveKey];
            const factId = adId + ':' + date;
            facts.push({factId, id, adId, date, month, spend, imp, native,
              clicks: channel === 0 ? link : null, video, engagement, result,
              reach: Math.floor(imp * between(70, 89) / 100)});
            if (!['registration', 'lead'].includes(objectiveKey)) continue;

            // A shared pool per initiative creates cross-channel overlap and repeats.
            // An explicit internal campaign reference takes precedence over UTM proof.
            const eventCount = between(0, Math.min(6, result + 2));
            for (let attempt = 0; attempt < eventCount; attempt++) {
              const person = 'persona-' + between(1, 151);
              const linked = between(0, 9) < 6;
              const conversion = {factId, person, initiativeId,
                campaignRef: linked ? id : null, utm: {...utm}};
              conversions.push(conversion);
              if (between(0, 9) === 0) conversions.push({...conversion});
            }
          }
        }
      }
    }
  }
  return {version: 1, seed, campaigns, ads, facts, conversions};
}
