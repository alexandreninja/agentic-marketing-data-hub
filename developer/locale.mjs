const requestedLanguage = typeof location === 'undefined' ? null : new URL(location.href).searchParams.get('lang');
export const english = requestedLanguage != null
  ? requestedLanguage === 'en'
  : typeof document !== 'undefined' && document.documentElement.lang === 'en';
export const locale = english ? 'en' : 'pt-BR';
export const t = (portuguese, translation) => english ? translation : portuguese;

export function languageUrl(language) {
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  return url.href;
}

// Labels are translated only for display. Filter values and exported IDs stay canonical.
const labels = {
  'Mercado da Lua de Papel': 'Paper Moon Market',
  'Bolsa Semente de Vidro': 'Glass Seed Grant',
  'Rota do Farol Lilás': 'Lilac Lighthouse Trail',
  'Ateliê de Nuvens Quadradas': 'Square Clouds Studio',
  'Oficina do Relógio de Maré': 'Tide Clock Workshop',
  'Vitrine do Jardim de Cobre': 'Copper Garden Showcase',
  'Círculo da Ponte de Âmbar': 'Amber Bridge Circle',
  'Feira das Lanternas Verdes': 'Green Lantern Fair',
  'Eventos': 'Events', 'Editais': 'Calls for proposals', 'Jornadas': 'Programs',
  'Produtos': 'Products', 'Iniciativas': 'Initiatives',
  'Descoberta': 'Discovery', 'Intenção': 'Intent', 'Alcance': 'Reach',
  'Conta Aurora': 'Aurora Account', 'Conta Horizonte': 'Horizon Account',
  'Orçamento piloto': 'Pilot budget', 'Fundo fictício': 'Synthetic fund',
  'Inscrições': 'Registrations', 'Leads na plataforma': 'On-platform leads',
  'Visitas à página': 'Page visits', 'Visualizações de vídeo': 'Video views', 'Engajamentos': 'Engagements',
};
export function displayLabel(value) {
  if (!english || typeof value !== 'string') return value;
  return value.split(' · ').map(part => Object.hasOwn(labels, part) ? labels[part] : part).join(' · ');
}
