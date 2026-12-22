import {displayLabel, english, languageUrl, locale, t} from './locale.mjs';
import {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowDown, ArrowLeft, ArrowUp, BarChart3, BookOpen, CalendarDays, ChevronRight, Code2, ExternalLink,
  Columns3, Download, Funnel, Image, LayoutDashboard, Layers3, Megaphone, Moon, Sun, TriangleAlert, X, SlidersHorizontal, CircleHelp, Search, ArrowUpDown} from 'lucide-react';
import {Button} from './ui/button';
import {Checkbox} from './ui/checkbox';
import {Dialog, DialogTrigger, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle} from './ui/dialog';
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from './ui/table';
import {Breakdown, CreativeArt, MetricBand, NoData, ResultGroups, Trend} from './visuals';
import {createExplorer, dateRange, dimensions, exportMonthly, formatValue, indicators, monthName, setFacet}
  from './analytics.mjs';
import './style.css';
import {noticeText} from './notice-text.mjs';
import './data-notice.css';

document.documentElement.lang = locale;
if (english) {
  const description = 'Explore paid media spend, campaign results and conversions with synthetic data and a deterministic engine.';
  for (const element of document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]')) element.content=description;
  for (const element of document.querySelectorAll('meta[property="og:image:alt"],meta[name="twitter:image:alt"]')) element.content='Agentic Marketing Data Hub overview with synthetic data';
  const ogLocale=document.querySelector('meta[property="og:locale"]');
  if(ogLocale) ogLocale.content='en_US';
}
const snapshot = JSON.parse(document.querySelector('#synthetic-data').textContent);
const explorer = createExplorer(snapshot);
const pages = [
  ['overview', t('Visão geral', 'Overview'), LayoutDashboard, t('Acompanhe o investimento em mídia e os leads únicos do período.', 'Track media spend and unique leads for the selected period.')],
  ['media', t('Mídia', 'Media'), BarChart3, t('Explore a relação entre plataformas, contas e campanhas.', 'Explore how platforms, accounts and campaigns relate.')],
  ['initiatives', t('Iniciativas', 'Initiatives'), Layers3, t('Navegue por tipo, iniciativa e campanha.', 'Explore initiative types, initiatives and campaigns.')],
  ['campaigns', t('Campanhas', 'Campaigns'), Megaphone, t('Ordene os resultados e abra uma campanha para ver como os custos foram calculados.', 'Sort results and open a campaign to see how costs were calculated.')],
  ['creatives', t('Criativos', 'Creatives'), Image, t('Biblioteca de anúncios fictícios e seus parâmetros de origem.', 'Explore synthetic ads and their tracking parameters.')],
];
const columnTitles = {platform: t('Plataforma', 'Platform'), initiative: t('Iniciativa', 'Initiative'), objective: t('Objetivo', 'Objective'),
  ...Object.fromEntries(Object.entries(indicators).map(([key, [label]]) => [key, label]))};
const defaultColumns = ['platform', 'initiative', 'objective', 'spend', 'imp', 'leads', 'cplConsolidated'];
const defaultMetrics = ['spend', 'imp', 'leads', 'cplConsolidated'];
const modules = {indicators: t('Indicadores', 'Metrics'), trend: t('Evolução mensal', 'Monthly trend'), distribution: t('Distribuição por canal', 'Channel breakdown'),
  results: t('Resultados por objetivo', 'Results by objective'), campaigns: t('Campanhas no recorte', 'Campaigns in selection')};
const defaultModules = ['indicators', 'trend', 'distribution', 'campaigns'];
const storageKey = 'databuilder.preferences.v1';
const guide = [
  [t('Selecione o recorte', 'Choose your filters'), t('Combine período, plataforma, iniciativa e objetivo. Mais filtros abre conta, tipo, origem do recurso e campanha. As opções acompanham os fatos disponíveis.', 'Combine dates, platform, initiative and objective. More filters adds account, type, funding source and campaign. Options reflect the available observations.'), '#filters'],
  [t('Compare medidas compatíveis', 'Compare compatible metrics'), t('Abra um indicador para ver sua definição. Resultados de objetivos diferentes aparecem em grupos separados. Um traço indica indisponibilidade.', 'Open a metric for its definition. Results for different objectives appear in separate groups. A dash means the metric is unavailable.'), '#workspace'],
  [t('Investigue uma campanha', 'Explore a campaign'), t('Use a navegação por mídia ou iniciativa. Na tabela, ordene colunas e abra a campanha para ver as métricas e seus criativos.', 'Browse by media or initiative. Sort the table and open a campaign to see its metrics and creatives.'), '#workspace'],
  [t('Ajuste sua visão', 'Customize your view'), t('Personalize módulos, indicadores e colunas. Salve as escolhas em um perfil local do navegador.', 'Choose your modules, metrics and columns. Save your choices in a profile on this browser.'), '#preferences'],
];
const defaultProfile = {columns: defaultColumns, metrics: defaultMetrics, modules: defaultModules};
const valuesAllowed = (values, base, defaults, max) => Array.isArray(values)
  ? [...new Set(values.filter(value => Object.hasOwn(base, value)))].slice(0, max) : defaults;
function normalizeProfile(saved) {
  return {
    columns: valuesAllowed(saved?.columns, columnTitles, defaultColumns, 14),
    metrics: valuesAllowed(saved?.metrics, indicators, defaultMetrics, 6),
    modules: valuesAllowed(saved?.modules, modules, defaultModules, Object.keys(modules).length),
  };
}
function loadPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    const profiles = Array.isArray(saved?.profiles) ? saved.profiles
      .filter(item => typeof item?.name === 'string' && item.name.trim()).slice(0, 8)
      .map(item => ({name: item.name.slice(0, 36), value: normalizeProfile(item.value)})) : [];
    return {theme: saved?.theme === 'dark' ? 'dark' : 'light', profile: normalizeProfile(saved?.profile), profiles};
  } catch {
    return {theme: 'light', profile: defaultProfile, profiles: []};
  }
}

function Brand() {
  return <div className="brand"><span>Agentic Marketing</span> <strong>Data Hub</strong></div>;
}

const quickRanges = [
  [t('Ano', 'Year'), dateRange.start, dateRange.end],
  [t('1º tri', 'Q1'), '2026-01-01', '2026-03-31'],
  [t('2º tri', 'Q2'), '2026-04-01', '2026-06-30'],
  [t('3º tri', 'Q3'), '2026-07-01', '2026-09-30'],
  [t('4º tri', 'Q4'), '2026-10-01', '2026-12-31'],
];

function Filters({scope, update, expanded, toggleExpanded, reset}) {
  const [dateError, setDateError] = useState('');
  const active = Object.keys(dimensions).filter(key => scope[key]);
  const keys = ['platform', 'initiative', 'objective'];
  function field(key) {
    const options = explorer.options(scope, key);
    return <label className="field" key={key}>
      <span>{dimensions[key]}</span>
      <select className="input" aria-label={dimensions[key]} value={scope[key] ?? ''}
        onChange={event => update(setFacet(scope, key, event.target.value))}>
        <option value="">{['type', 'objective', 'funding'].includes(key) ? t('Todos', 'All') : t('Todas', 'All')}</option>
        {scope[key] && !options.some(option => option.value === scope[key]) &&
          <option value={scope[key]}>{displayLabel(scope[key])} {t('· sem dados', '· no data')}</option>}
        {options.map(option => <option value={option.value} key={option.value}>{displayLabel(option.label)}</option>)}
      </select>
    </label>;
  }
  function changeDate(key, value) {
    const next = {...scope, [key]: value};
    if (!value || next.start < dateRange.start || next.end > dateRange.end || next.start > next.end) {
      setDateError(t('Data inválida. Mantivemos o período anterior em 2026.', 'Invalid date. The previous 2026 date range is still selected.'));
      return;
    }
    setDateError('');
    update(next);
  }
  return <section id="filters" tabIndex={-1} className="filters" aria-label={t('Filtros dependentes', 'Dependent filters')}>
    <div className="range-row">
      <h2><CalendarDays size={16} aria-hidden="true" /> {t('Recorte de 2026', '2026 reporting period')}</h2>
      <div className="range-options" role="group" aria-label={t('Períodos rápidos de 2026', 'Quick date ranges for 2026')}>
        {quickRanges.map(([label, start, end]) => <button type="button" key={label}
          aria-pressed={scope.start === start && scope.end === end}
          onClick={() => {setDateError(''); update({...scope, start, end});}}>{label}</button>)}
      </div>
    </div>
    <div className="filter-grid">
      <fieldset className="period-field">
        <legend>{t('Período', 'Date range')}</legend>
        <div className="period-inputs">
          <CalendarDays size={15} aria-hidden="true" />
          <input aria-label={t('Data inicial', 'Start date')} type="date" min={dateRange.start} max={scope.end} value={scope.start}
            onChange={event => changeDate('start', event.target.value)} />
          <span aria-hidden="true">–</span>
          <input aria-label={t('Data final', 'End date')} type="date" min={scope.start} max={dateRange.end} value={scope.end}
            onChange={event => changeDate('end', event.target.value)} />
        </div>
      </fieldset>
      {keys.map(field)}
      <Button className="filters-button" size="sm" variant="outline" onClick={toggleExpanded} aria-expanded={expanded}>
        <Funnel size={14} /> {expanded ? t('Menos filtros', 'Fewer filters') : t('Mais filtros', 'More filters')}
      </Button>
    </div>
    {expanded && <div className="filter-extra">{['type', 'account', 'funding', 'campaign'].map(field)}</div>}
    <div className="filter-actions">
      {active.map(key => <Button size="sm" variant="secondary" key={key}
        onClick={() => update(setFacet(scope, key, ''))} aria-label={t('Remover filtro de ', 'Remove filter: ') + dimensions[key]}>
        {key === 'campaign' ? t('Campanha selecionada', 'Selected campaign') : displayLabel(scope[key])}<X size={13} />
      </Button>)}
      {(active.length > 0 || scope.start !== dateRange.start || scope.end !== dateRange.end) &&
        <Button size="sm" variant="ghost" onClick={() => {setDateError(''); reset();}}>{t('Limpar recorte', 'Clear filters')}</Button>}
      {dateError && <span className="error" role="alert">{dateError}</span>}
    </div>
  </section>;
}

function CampaignTable({campaigns, columns, open, configure}) {
  const [orderBy, setSort] = useState({key: 'spend', desc: true});
  const sort = orderBy.key === 'name' || columns.includes(orderBy.key) ? orderBy : {key:'name', desc:false};
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const search = useRef(null);
  const normalized = query.trim().toLocaleLowerCase(locale);
  const found = campaigns.filter(c => ([c.name, c.initiative, c.platform].map(displayLabel).join(' ')).toLocaleLowerCase(locale).includes(normalized));
  const columnValue = (campaign, key) => campaign.metrics[key] ?? campaign[key] ?? null;
  const visible = found.toSorted((a, b) => {
    const u = columnValue(a, sort.key), v = columnValue(b, sort.key);
    if (u == null || v == null) return Number(u == null) - Number(v == null);
    const order = typeof u === 'number' ? u - v : displayLabel(u).localeCompare(displayLabel(v), locale);
    return sort.desc ? -order : order;
  });
  const limit = 8;
  const maxPage = Math.max(0, Math.ceil(visible.length / limit) - 1);
  const current = Math.min(page, maxPage);
  function sortBy(key) {
    setPage(0);
    setSort({key, desc: sort.key === key ? !sort.desc : Object.hasOwn(indicators, key)});
  }
  function cell(campaign, key) {
    if (Object.hasOwn(indicators, key)) return formatValue(key, campaign.metrics[key]);
    return key === 'platform'
      ? <span className={'channel-pill channel-' + campaign.platform.split(' ')[0].toLowerCase()}>{campaign.platform}</span>
      : displayLabel(campaign[key]);
  }
  return <section className="panel table-panel" aria-labelledby="campaign-table-title">
    <header className="panel-head table-heading">
      <h2 id="campaign-table-title">{t('Campanhas no recorte', 'Campaigns in selection')} <span role="status">{visible.length}</span></h2>
      <div className="flex flex-wrap gap-2">
        <label className="search-label"><Search size={15} aria-hidden="true" />
          <input ref={search} className="input search" type="search" placeholder={t('Buscar campanha', 'Search campaigns')} aria-label={t('Buscar campanha', 'Search campaigns')}
          value={query} onChange={event => {setQuery(event.target.value); setPage(0);}} /></label>
        <Button size="sm" variant="outline" onClick={configure}><Columns3 size={15} />{t('Selecionar colunas', 'Choose columns')}</Button>
      </div>
    </header>
    <div className="table-scroll" role="region" aria-label={t('Tabela rolável de campanhas', 'Scrollable campaign table')} tabIndex="0">
      <Table aria-labelledby="campaign-table-title">
        <TableHeader><TableRow>
          {['name', ...columns].map(key => <TableHead key={key} scope="col"
            aria-sort={sort.key === key ? (sort.desc ? 'descending' : 'ascending') : undefined}
            className={Object.hasOwn(indicators, key) ? 'numeric' : ''}>
            <button type="button" onClick={() => sortBy(key)}>
              {key === 'name' ? t('Campanha', 'Campaign') : columnTitles[key]}
              {sort.key === key ? (sort.desc ? <ArrowDown size={13} /> : <ArrowUp size={13} />)
                : <ArrowUpDown className="sort-hint" size={12} />}
            </button>
          </TableHead>)}
        </TableRow></TableHeader>
        <TableBody>{visible.slice(current * limit, (current + 1) * limit).map(campaign => <TableRow key={campaign.id}>
          <TableCell><button type="button" className="campaign-link" onClick={() => open(campaign.id)}>{displayLabel(campaign.name)}</button></TableCell>
          {columns.map(key => <TableCell className={Object.hasOwn(indicators, key) ? 'numeric' : ''} key={key}>
            {cell(campaign, key)}
          </TableCell>)}
        </TableRow>)}</TableBody>
      </Table>
    </div>
    {visible.length ? <div className="pagination">
      <span>{visible.length} {visible.length === 1 ? t('campanha', 'campaign') : t('campanhas', 'campaigns')}</span>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="ghost" disabled={current === 0} onClick={() => setPage(current - 1)}>{t('Anterior', 'Previous')}</Button>
        <span>{current + 1} / {maxPage + 1}</span>
        <Button size="sm" variant="ghost" disabled={current >= maxPage} onClick={() => setPage(current + 1)}>{t('Próxima', 'Next')}</Button>
      </div>
    </div> : <NoData title={t('Nenhuma campanha encontrada', 'No campaigns found')} description={t('Tente outro nome, iniciativa ou plataforma.', 'Try another name, initiative or platform.')}>
      <Button size="sm" variant="outline" onClick={() => {setQuery(''); search.current?.focus();}}>{t('Limpar busca', 'Clear search')}</Button>
    </NoData>}
  </section>;
}

function ProfileEditor({profile, profiles, save, currentGroup}) {
  const [message, status] = useState('');
  const [group, setGroup] = useState(currentGroup);
  const [name, setName] = useState('');
  const sets = {columns: columnTitles, metrics: Object.fromEntries(Object.entries(indicators)
    .map(([key, value]) => [key, value[0]])), modules};
  const toggle = (key, checked) => {
    const values = checked ? [...profile[group], key] : profile[group].filter(item => item !== key);
    save({profile: normalizeProfile({...profile, [group]: values})});
  };
  function storeProfile() {
    const label = name.trim();
    if (!label) return;
    const updated = [...profiles.filter(item => item.name !== label), {name: label, value: profile}].slice(-8);
    save({profiles: updated});
    setName('');
    status(t('Perfil salvo.', 'Profile saved.'));
  }
  return <>
    <div className="profile-tabs" role="group" aria-label={t('Opções de personalização', 'Customization options')}>
      {Object.entries({modules:t('Módulos', 'Modules'), metrics:t('Indicadores', 'Metrics'), columns:t('Colunas', 'Columns')}).map(([key, label]) =>
        <Button key={key} size="sm" variant={group === key ? 'default' : 'outline'} aria-pressed={group === key}
          onClick={() => setGroup(key)}>{label}</Button>)}
    </div>
    <p className="profile-count" role="status">{profile[group].length} {t('de', 'of')} {{metrics:6, columns:14, modules:Object.keys(modules).length}[group]} {t('selecionados · Alterações imediatas', 'selected · Changes apply immediately')}</p>
    <div className="checklist">{Object.entries(sets[group]).map(([key, label]) => <label key={key}>
      <Checkbox checked={profile[group].includes(key)} disabled={group === 'columns' && profile.columns.length >= 14 &&
        !profile.columns.includes(key) || group === 'metrics' && profile.metrics.length >= 6 && !profile.metrics.includes(key)}
        onCheckedChange={checked => toggle(key, checked)} />{label}
    </label>)}</div>
    <div className="profile-actions">
      <label className="field"><span>{t('Nome do perfil', 'Profile name')}</span><input aria-label={t('Nome do perfil', 'Profile name')} className="input" maxLength={36} value={name}
        onChange={event => setName(event.target.value)} placeholder={t('Ex. Acompanhamento mensal', 'e.g. Monthly reporting')} /></label>
      <Button variant="outline" disabled={!name.trim()} onClick={storeProfile}>{t('Salvar perfil', 'Save profile')}</Button>
    </div>
    <p className="profile-message" role="status">{message}</p>
    {profiles.length > 0 && <ul className="saved-profiles">{profiles.map(item => <li key={item.name}>
      <Button variant="secondary" size="sm" onClick={() => {save({profile: item.value}); status(t('Perfil aplicado.', 'Profile applied.'));}}>{item.name}</Button>
      <Button variant="ghost" size="icon" aria-label={t('Excluir perfil ', 'Delete profile ') + item.name}
        onClick={() => save({profiles: profiles.filter(profile => profile !== item)})}><X size={14} /></Button>
    </li>)}</ul>}
    <Button variant="ghost" onClick={() => {save({profile: defaultProfile}); status(t('Padrão restaurado.', 'Defaults restored.'));}}>{t('Restaurar padrão', 'Restore defaults')}</Button>
  </>;
}

function Metadata({entries}) {
  return <dl className="metadata">{entries.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

function MetricMethod({name, total, series, scope}) {
  const [label, , description] = indicators[name];
  const operands = name === 'cpr' ? [[t('Investimento comparável', 'Comparable spend'), total.cprInvestment, 'spend'], [t('Resultados comparáveis', 'Comparable results'), total.cprResults, 'result']]
    : name === 'cpl' ? [[t('Investimento vinculado', 'Linked spend'), total.cplLinkedInvestment, 'spend'], [t('Pares vinculados', 'Linked pairs'), total.cplLinkedLeads, 'leads']]
    : name === 'cplConsolidated' ? [[t('Investimento de inscrição e captação', 'Spend on registration and lead generation'), total.cplConsolidatedInvestment, 'spend'],
      [t('Pares pagos distintos', 'Distinct paid pairs'), total.cplConsolidatedLeads, 'leads']] : [];
  return <><p>{description}</p><Metadata entries={[[label, formatValue(name, total[name])],
    ...operands.map(([caption, value, key]) => [caption, formatValue(key,value)])]} />
    <details className="chart-details"><summary>{t('Detalhar indicador por mês', 'View this metric by month')}</summary>
      <Metadata entries={Array.from({length:Number(scope.end.slice(5,7)) - Number(scope.start.slice(5,7)) + 1}, (_, i) => {
        const month = scope.start.slice(0,5) + String(Number(scope.start.slice(5,7)) + i).padStart(2,'0');
        const value = series.find(row => row.month === month)?.[name];
        return [monthName(month), value == null ? t('Indisponível', 'Unavailable') : formatValue(name,value)];
      })} />
    </details></>;
}

function DataNotice() {
  const title = useRef(null);
  return <Dialog defaultOpen>
    <DialogTrigger asChild>
      <button className="edition-note" type="button">
        <span aria-hidden="true" /> {t('Dados sintéticos', 'Synthetic data')}
      </button>
    </DialogTrigger>
    <DialogContent className="data-notice" onOpenAutoFocus={event => {
      event.preventDefault();
      title.current?.focus({preventScroll:true});
    }}>
      <TriangleAlert aria-hidden="true" className="notice-icon" />
      <DialogTitle className="notice-title" ref={title} tabIndex={-1}>
        {t('Atenção: dados integralmente sintéticos','Warning: all data is synthetic')}
      </DialogTitle>
      <DialogDescription className="notice-copy">{noticeText(t(
        'O Agentic Marketing Data Hub usa uma base sintética para demonstrar como analisar campanhas e conversões. Todos os investimentos, campanhas, indicadores e registros desta demonstração são fictícios. Os resultados não representam o desempenho de uma organização real.',
        'Agentic Marketing Data Hub uses a synthetic dataset to demonstrate how to analyze campaigns and conversions. All spending figures, campaigns, metrics and records in this demo are fictional. The results do not reflect the performance of any real organization.'
      ))}</DialogDescription>
      <DialogClose data-slot="notice-confirm" className="notice-confirm">{t('Entendi, continuar','Got it, continue')}</DialogClose>
    </DialogContent>
  </Dialog>;
}

function App() {
  const [preferences, savePreferences] = useState(loadPreferences);
  const [scope, setScope] = useState(dateRange);
  const [section, setSection] = useState('overview');
  const [metric, setMetric] = useState('spend');
  const [advanced, setAdvanced] = useState(false);
  const [modal, setModal] = useState(null);
  const [guideStep, setGuideStep] = useState(0);
  const returnFocus = useRef(null);
  const [storageFailed, setStorageFailed] = useState(false);
  const heading = useRef(null);
  const first = useRef(true);
  const hasPortal = document.querySelector('meta[name="editions-portal"]') != null;
  const view = useMemo(() => explorer.view(scope), [scope]);
  const {profile, theme, profiles} = preferences;
  const activePage = pages.find(page => page[0] === section);
  const openCampaign = id => setModal({kind:'campaign', id});
  const explain = name => setModal({kind:'metric', name});
  const configure = (group = 'modules') => setModal({kind:'profile', group});
  const apply = patch => savePreferences(previous => ({...previous, ...patch}));
  const nav = next => setSection(next);
  const changeScope = next => setScope(next);
  const select = (key, value) => changeScope(setFacet(scope, key, value));
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(preferences));
      setStorageFailed(false);
    } catch {setStorageFailed(true);}
  }, [preferences]);
  useEffect(() => {
    if (first.current) first.current = false;
    else heading.current?.focus();
  }, [section]);

  function chooseMonth(month) {
    const end = new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5)), 0)).toISOString().slice(0, 10);
    changeScope({...scope, start: month + '-01' > scope.start ? month + '-01' : scope.start,
      end: end < scope.end ? end : scope.end});
  }
  function download() {
    const url = URL.createObjectURL(new Blob([exportMonthly(view.series)], {type: 'text/csv;charset=utf-8'}));
    const link = document.createElement('a');
    link.download = t('agentic-marketing-indicadores-mensais.csv', 'agentic-marketing-monthly-metrics.csv');
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function exploreCampaign(id, next) {
    select('campaign', id);
    setModal(null);
    nav(next);
  }
  function breakdown(dimension, title) {
    return <Breakdown rows={view.breakdown(dimension)} total={view.total} title={title} byChannel={dimension === 'platform'}
      onSelect={value => select(dimension, value)} />;
  }
  const trend = <Trend scope={scope} series={view.series} metric={metric} onMetric={setMetric} onMonth={chooseMonth} />;
  const campaign = modal?.kind === 'campaign' ? view.rows.find(row => row.id === modal.id) : null;
  const creative = modal?.kind === 'creative' ? view.ads.find(ad => ad.id === modal.id) : null;
  const table = <CampaignTable campaigns={view.rows} columns={profile.columns} open={openCampaign}
    configure={() => configure('columns')} />;
  const hierarchy = section === 'media' ? ['platform', 'account'] : ['type', 'initiative'];
  const focusDimension = scope[hierarchy[0]] ? hierarchy[1] : hierarchy[0];
  const sectionTitle = modal?.kind === 'profile' ? t('Minha experiência', 'My preferences') : modal?.kind === 'metric'
    ? indicators[modal.name][0] : campaign ? displayLabel(campaign.name) : creative ? t('Detalhes do criativo', 'Creative details')
    : modal?.kind === 'guide' ? guide[guideStep][0] : modal?.kind === 'reuse' ? t('Reutilizar a arquitetura', 'Reuse the architecture') : t('Metodologia', 'Methodology');
  const visibleModules = profile.modules.filter(key => key !== 'indicators' || profile.metrics.length);
  const counts = view.rows.length + (view.rows.length === 1 ? t(' campanha', ' campaign') : t(' campanhas', ' campaigns'))
    + ' · ' + view.ads.length + (view.ads.length === 1 ? t(' anúncio', ' ad') : t(' anúncios', ' ads'));

  return <>
    <a className="skip-link" href="#workspace">{t('Pular para o painel', 'Skip to dashboard')}</a>
    <div className="app-shell" onClickCapture={event => {
      if (!modal) returnFocus.current = event.target.closest('button');
    }}>
      <aside className="rail">
        <div className="rail-identity"><Brand />
          <nav className="language-picker" aria-label={t('Idioma', 'Language')}>
            <a href={languageUrl('pt')} lang="pt-BR" hrefLang="pt-BR" aria-current={!english ? 'true' : undefined}>Português</a>
            <span aria-hidden="true">|</span>
            <a href={languageUrl('en')} lang="en" hrefLang="en" aria-current={english ? 'true' : undefined}>English</a>
          </nav>
        </div>
        <nav className="rail-nav" aria-label={t('Seções do painel', 'Dashboard sections')}>
          {pages.map(([key, label, Icon]) => <button type="button" key={key}
            aria-current={section === key ? 'page' : undefined} onClick={() => nav(key)}>
            <Icon size={19} aria-hidden="true" /><span>{label}</span>
          </button>)}
        </nav>
        <svg className="signal" viewBox="0 0 220 160" aria-hidden="true">
          {Array.from({length: 16}, (_, i) =>
            <path key={i} d={'M-10 ' + (65 + i * 5) + ' C70 ' + (i * 6 - 60) + ' 120 ' + (220 - i * 7) + ' 230 ' + (48 - i * 3)} />)}
        </svg>
        <footer className="rail-footer">
          <button type="button" onClick={() => setModal({kind:'methods'})}><BookOpen size={17} /> {t('Metodologia', 'Methodology')}</button>
          <button type="button" onClick={() => setModal({kind:'reuse'})}><Code2 size={17} /> {t('Reutilizar', 'Reuse')}</button>
          {hasPortal && <a href={english ? "../index.en.html#hub" : "../index.html#hub"}><ArrowLeft size={17} /> {t('Portfólio do autor', 'Author’s portfolio')}</a>}
        </footer>
      </aside>
      <div className="app-body">
        <header className="top-bar">
          <DataNotice />
          <div className="top-actions">
            <Button variant="ghost" size="sm" onClick={() => {setGuideStep(0); setModal({kind:'guide'});}}><CircleHelp />{t('Guia', 'Guide')}</Button>
            <Button id="preferences" variant="outline" size="sm" aria-label={t('Personalizar', 'Customize')} onClick={() => configure()}>
              <SlidersHorizontal /> <span>{t('Personalizar', 'Customize')}</span>
            </Button>
            <Button variant="outline" size="icon" aria-label={theme === 'dark' ? t('Usar tema claro', 'Use light theme') : t('Usar tema escuro', 'Use dark theme')}
              onClick={() => apply({theme: theme === 'dark' ? 'light' : 'dark'})}>
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </Button>
            <Button size="sm" title={t('Exportar indicadores mensais em CSV', 'Export monthly metrics as CSV')} onClick={download} disabled={!view.total.observations}>
              <Download size={15} /> <span>CSV</span>
            </Button>
          </div>
        </header>
        <main id="workspace" className="workspace" tabIndex={-1}>
          <header className="page-heading">
            <div><h1 ref={heading} tabIndex="-1">{activePage[1]}</h1><p>{activePage[3]}</p></div>
            <span className="edition-label" role="status">{counts}</span>
          </header>
          <Filters scope={scope} update={changeScope} expanded={advanced} toggleExpanded={() => setAdvanced(!advanced)}
            reset={() => changeScope(dateRange)} />
          {!view.total.observations ? <NoData title={t('Sem dados neste recorte', 'No data in this selection')}
            description={t('O período e os filtros selecionados não têm observações em comum.', 'No observations match the selected date range and filters.')}>
            <Button onClick={() => changeScope(dateRange)}>{t('Mostrar todos os dados', 'Show all data')}</Button>
          </NoData> : <div className="view-content" key={section}>
            {section === 'overview' && <>
              {visibleModules.includes('indicators') && profile.metrics.length > 0 &&
                <MetricBand keys={profile.metrics} total={view.total} series={view.series} scope={scope} onExplain={explain} />}
              <div className="analysis-grid">
                {visibleModules.includes('trend') && trend}
                {visibleModules.includes('distribution') && breakdown('platform',t('Distribuição por canal', 'Channel breakdown'))}
              </div>
              {visibleModules.includes('results') && <ResultGroups groups={view.breakdown('objective')} onSelect={value => select('objective', value)} />}
              {visibleModules.includes('campaigns') && table}
              {visibleModules.length === 0 && <NoData title={t('Visão geral sem módulos visíveis', 'No visible overview modules')}
                description={t('Escolha os módulos e indicadores que deseja acompanhar.', 'Choose the modules and metrics you want to track.')}>
                <Button onClick={() => configure()}>{t('Escolher módulos', 'Choose modules')}</Button>
              </NoData>}
            </>}
            {['media', 'initiatives'].includes(section) && <>
              <div className="hierarchy"><button type="button" onClick={() => select(hierarchy[0], '')}>{activePage[1]}</button>
                {hierarchy.filter(key => scope[key]).map(key => <span key={key}><ChevronRight size={13} />{displayLabel(scope[key])}</span>)}</div>
              <div className="analysis-grid">{trend}{breakdown(focusDimension, dimensions[focusDimension] + t(' no recorte', ' in selection'))}</div>
              <h2 className="section-title">{t('Resultados por objetivo', 'Results by objective')}</h2>
              <ResultGroups groups={view.breakdown('objective')} onSelect={value => select('objective', value)} />
              {table}
            </>}
            {section === 'campaigns' && table}
            {section === 'creatives' && <section className="creative-grid" aria-label={t('Criativos filtrados', 'Filtered creatives')}>
              {view.ads.length ? view.ads.map(ad => <button type="button" className="creative-card panel" key={ad.id}
                aria-label={t('Abrir peça ', 'Open creative ') + (ad.variant + 1) + ' · ' + displayLabel(ad.campaign.name)}
                onClick={() => setModal({kind:'creative', id: ad.id})}>
                <CreativeArt ad={ad} /><span className="creative-caption">{displayLabel(ad.campaign.name)}<small>{ad.campaign.platform}</small></span>
              </button>) : <p className="panel empty">{t('Nenhum criativo no recorte.', 'No creatives in this selection.')}</p>}
            </section>}
          </div>}
          <footer className="workspace-footer">
            <a href="https://github.com/alexandreninja">Alexandre Carvalho Ribeiro Costa <ExternalLink size={13} /></a>
            {hasPortal && <a href={english ? "../hub.en.html" : "../databuilder.html"} download={english ? "agentic-marketing-data-hub.en.html" : "agentic-marketing-data-hub-demo.html"}>{t('HTML offline', 'Offline HTML')}</a>}
          </footer>
        </main>
      </div>
    </div>
    <Dialog open={modal != null} onOpenChange={open => {if (!open) setModal(null);}}>
      {modal && <DialogContent className="app-dialog" onCloseAutoFocus={event => {
        event.preventDefault();
        const target = returnFocus.current;
        (target?.isConnected ? target : heading.current)?.focus();
      }}>
        <DialogHeader><DialogTitle>{sectionTitle}</DialogTitle>
          <DialogDescription>{modal.kind === 'profile' ? (storageFailed ? t('Armazenamento indisponível. Ajustes válidos apenas nesta sessão.', 'Storage is unavailable. Your preferences apply to this session only.') : t('Preferências salvas neste navegador.', 'Preferences are saved in this browser.'))
            : modal.kind === 'guide' ? t('Passo ', 'Step ') + (guideStep + 1) + t(' de ', ' of ') + guide.length
            : modal.kind === 'reuse' ? t('Projeto de Alexandre Carvalho Ribeiro Costa.', 'A project by Alexandre Carvalho Ribeiro Costa.') : t('Agentic Marketing Data Hub · dados sintéticos', 'Agentic Marketing Data Hub · synthetic data')}</DialogDescription>
        </DialogHeader>
        {modal.kind === 'profile' && <ProfileEditor key={modal.group} profile={profile} profiles={profiles}
          currentGroup={modal.group} save={apply} />}
        {modal.kind === 'metric' && <MetricMethod name={modal.name} total={view.total} series={view.series} scope={scope} />}
        {modal.kind === 'reuse' && <>
          <p>{t('Esta arquitetura deriva da plataforma de gestão de tráfego desenvolvida pelo autor. O painel calcula indicadores no navegador e funciona offline com a base sintética incluída.', 'This architecture is based on the author’s paid media management platform. The dashboard calculates metrics in your browser and runs offline with the included synthetic dataset.')}</p>
          <Metadata entries={[
            [t('Estudar', 'Study'), t('Siga o README do pacote genérico para conferir a mesma seleção no painel, na API local e no SQLite.', 'Follow the README in the generic package to compare the same selection in the dashboard, local API and SQLite.')],
            [t('Adaptar', 'Adapt'), t('Experimente o formulário fictício do pacote e descubra por que quatro envios acrescentam apenas dois leads.', 'Try the sample form in the package and find out why four submissions add only two leads.')],
            [t('Construir', 'Build'), t('Use o roteiro de AGENTS.md no ZIP com seu agente de IA para definir fontes, regras e testes. Crie sua própria identidade e infraestrutura.', 'Use AGENTS.en.md in the ZIP with your AI assistant to define sources, rules and tests. Bring your own identity and infrastructure.')]
          ]} />
          <div className="reuse-links">
            {hasPortal && <a download="agentic-marketing-data-hub-source.zip" href="../databuilder-source.zip"><Download size={16}/> {t('Código reutilizável', 'Reusable code')}</a>}
            <a href={`https://github.com/alexandreninja/agentic-marketing-data-hub/blob/codex/portfolio-experience/developer/REUSE${english ? '.en' : ''}.md`}><Code2 size={16}/> {t('Guia do Hub', 'Hub guide')}</a>
          </div>
        </>}
        {modal.kind === 'methods' && <>
          <p>{t('O painel usa dados integralmente sintéticos e calcula os indicadores no navegador, a partir do mesmo modelo da API local.', 'The dashboard uses synthetic data and calculates metrics in your browser with the same model as the local API.')}</p>
          <p>{t('Um traço indica ausência de cobertura, resultados de objetivos incompatíveis ou denominador indisponível. Zero é um valor observado.', 'A dash means coverage is missing, objectives are incompatible or the denominator is unavailable. Zero is an observed value.')}</p>
          <Metadata entries={Object.entries(indicators).map(([, [label, , description]]) => [label, description])} />
        </>}
        {modal.kind === 'guide' && <>
          <p aria-live="polite">{guide[guideStep][1]}</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" disabled={guideStep === 0} onClick={() => setGuideStep(guideStep - 1)}>{t('Anterior', 'Previous')}</Button>
            {guideStep < guide.length - 1 && <Button onClick={() => setGuideStep(guideStep + 1)}>{t('Próximo', 'Next')}</Button>}
            <Button variant="secondary" asChild><a href={guide[guideStep][2]} onClick={() => {
              returnFocus.current = document.querySelector(guide[guideStep][2]);
              setModal(null);
            }}>{t('Ir à seção', 'Go to section')}</a></Button>
          </div>
        </>}
        {campaign && <>
          <Metadata entries={[[dimensions.platform,campaign.platform],[dimensions.account,displayLabel(campaign.account)],
            [dimensions.initiative,displayLabel(campaign.initiative)],[dimensions.objective,displayLabel(campaign.objective)],
            ...['spend','imp','result','cpr','leads','leadsLinked','leadsAdditional','cpl','cplConsolidated']
              .map(key => [indicators[key][0], formatValue(key, campaign.metrics[key])])]} />
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => exploreCampaign(campaign.id, 'overview')}>{t('Abrir recorte', 'Open selection')}</Button>
            <Button variant="outline" onClick={() => exploreCampaign(campaign.id, 'creatives')}>{t('Ver criativos', 'View creatives')}</Button>
          </div>
        </>}
        {creative && <>
          <CreativeArt ad={creative} />
          <Metadata entries={Object.entries(creative.utm).map(([key,value]) => ['utm_' + key, value])} />
          <Button onClick={() => openCampaign(creative.campaignId)}>{t('Ver campanha', 'View campaign')}</Button>
        </>}
      </DialogContent>}
    </Dialog>
  </>;
}

createRoot(document.querySelector('#root')).render(<App />);
