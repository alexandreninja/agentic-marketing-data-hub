import {useEffect, useMemo, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowDown, ArrowLeft, ArrowUp, BarChart3, BookOpen, CalendarDays, ChevronRight,
  Columns3, Download, Funnel, Image, LayoutDashboard, Layers3, Megaphone, Moon, Sun, X} from 'lucide-react';
import {Button} from './ui/button';
import {Checkbox} from './ui/checkbox';
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from './ui/dialog';
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from './ui/table';
import {Breakdown, CreativeArt, MetricBand, ResultGroups, Trend} from './visuals';
import {createExplorer, dateRange, dimensions, exportMonthly, formatValue, indicators, setFacet}
  from './analytics.mjs';
import './style.css';

const snapshot = JSON.parse(document.querySelector('#synthetic-data').textContent);
const explorer = createExplorer(snapshot);
const pages = [
  ['overview', 'Visão geral', LayoutDashboard, 'Desempenho de mídia e conversões por recorte.'],
  ['media', 'Mídia', BarChart3, 'Explore a relação entre plataformas, contas e campanhas.'],
  ['initiatives', 'Iniciativas', Layers3, 'Navegue por tipo, iniciativa e campanha.'],
  ['campaigns', 'Campanhas', Megaphone, 'Compare campanhas e inspecione os operandos do recorte.'],
  ['creatives', 'Criativos', Image, 'Biblioteca de anúncios fictícios e seus parâmetros de origem.'],
];
const columnTitles = {platform: 'Plataforma', initiative: 'Iniciativa', objective: 'Objetivo',
  ...Object.fromEntries(Object.entries(indicators).map(([key, [label]]) => [key, label]))};
const defaultColumns = ['platform', 'initiative', 'objective', 'spend', 'imp', 'leads', 'cplConsolidated'];
const defaultMetrics = ['spend', 'imp', 'leads', 'cplConsolidated'];
const modules = {indicators: 'Indicadores', trend: 'Evolução mensal', distribution: 'Distribuição por canal',
  results: 'Resultados por objetivo', campaigns: 'Campanhas no recorte'};
const defaultModules = ['indicators', 'trend', 'distribution', 'campaigns'];
const storageKey = 'databuilder.preferences.v1';
const guide = [
  ['Selecione o recorte', 'Combine período, plataforma, iniciativa e objetivo. Mais filtros abre conta, tipo, origem do recurso e campanha. As opções acompanham os fatos disponíveis.', '#filters'],
  ['Compare medidas compatíveis', 'Abra um indicador para ver sua definição. Resultados de objetivos diferentes aparecem em grupos separados. Um traço indica indisponibilidade.', '#workspace'],
  ['Investigue uma campanha', 'Use a navegação por mídia ou iniciativa. Na tabela, ordene colunas e abra a campanha para ver as métricas e seus criativos.', '#workspace'],
  ['Ajuste sua visão', 'Personalize módulos, indicadores e colunas. Salve as escolhas em um perfil local do navegador.', '#preferences'],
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
  return <div className="brand"><span className="brand-bars" aria-hidden="true"><i /><i /><i /></span>DataBuilder</div>;
}

function Filters({scope, update, expanded, toggleExpanded, reset}) {
  const [dateError, setDateError] = useState('');
  const active = Object.keys(dimensions).filter(key => scope[key]);
  const keys = ['platform', 'initiative', 'objective'];
  const field = key => <label className="field" key={key}>
    <span>{dimensions[key]}</span>
    <select className="input" aria-label={dimensions[key]} value={scope[key] ?? ''}
      onChange={event => update(setFacet(scope, key, event.target.value))}>
      <option value="">{['type', 'objective', 'funding'].includes(key) ? 'Todos' : 'Todas'}</option>
      {explorer.options(scope, key).map(option => <option value={option.value} key={option.value}>{option.label}</option>)}
    </select>
  </label>;
  function changeDate(key, value) {
    const next = {...scope, [key]: value};
    if (!value || next.start < dateRange.start || next.end > dateRange.end || next.start > next.end) {
      setDateError('Escolha um intervalo válido em 2026.');
      return;
    }
    setDateError('');
    update(next);
  }
  return <section id="filters" className="filters" aria-label="Filtros dependentes">
    <div className="filter-grid">
      <fieldset className="period-field">
        <legend>Período</legend>
        <div className="period-inputs">
          <CalendarDays size={15} aria-hidden="true" />
          <input aria-label="Data inicial" type="date" min={dateRange.start} max={scope.end} value={scope.start}
            onChange={event => changeDate('start', event.target.value)} />
          <span aria-hidden="true">–</span>
          <input aria-label="Data final" type="date" min={scope.start} max={dateRange.end} value={scope.end}
            onChange={event => changeDate('end', event.target.value)} />
        </div>
      </fieldset>
      {keys.map(field)}
    </div>
    {expanded && <div className="filter-extra">{['type', 'account', 'funding', 'campaign'].map(field)}</div>}
    <div className="filter-actions">
      <Button size="sm" variant="ghost" onClick={toggleExpanded} aria-expanded={expanded}>
        <Funnel size={14} /> {expanded ? 'Menos filtros' : 'Mais filtros'}
      </Button>
      {active.map(key => <Button size="sm" variant="secondary" key={key}
        onClick={() => update(setFacet(scope, key, ''))} aria-label={'Remover filtro de ' + dimensions[key]}>
        {key === 'campaign' ? 'Campanha selecionada' : scope[key]}<X size={13} />
      </Button>)}
      {(active.length > 0 || scope.start !== dateRange.start || scope.end !== dateRange.end) &&
        <Button size="sm" variant="ghost" onClick={() => {setDateError(''); reset();}}>Limpar recorte</Button>}
      {dateError && <span className="error" role="alert">{dateError}</span>}
    </div>
  </section>;
}

function CampaignTable({campaigns, columns, open, configure}) {
  const [sort, setSort] = useState({key: 'spend', desc: true});
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const normalized = query.trim().toLocaleLowerCase('pt-BR');
  const found = campaigns.filter(c => (c.name + ' ' + c.initiative + ' ' + c.platform).toLocaleLowerCase('pt-BR').includes(normalized));
  const columnValue = (campaign, key) => campaign.metrics[key] ?? campaign[key] ?? null;
  const visible = found.toSorted((a, b) => {
    const u = columnValue(a, sort.key), v = columnValue(b, sort.key);
    if (u == null || v == null) return Number(u == null) - Number(v == null);
    const order = typeof u === 'number' ? u - v : u.localeCompare(v, 'pt-BR');
    return sort.desc ? -order : order;
  });
  const limit = 8;
  const maxPage = Math.max(0, Math.ceil(visible.length / limit) - 1);
  const current = Math.min(page, maxPage);
  function sortBy(key) {
    setPage(0);
    setSort(old => ({key, desc: old.key === key ? !old.desc : typeof campaigns[0]?.metrics[key] === 'number'}));
  }
  function cell(campaign, key) {
    if (Object.hasOwn(indicators, key)) return formatValue(key, campaign.metrics[key]);
    return key === 'platform'
      ? <span className={'channel-pill channel-' + campaign.platform.split(' ')[0].toLowerCase()}>{campaign.platform}</span>
      : campaign[key];
  }
  return <section className="panel table-panel" aria-labelledby="campaign-table-title">
    <header className="panel-head table-heading">
      <h2 id="campaign-table-title">Campanhas no recorte</h2>
      <div className="flex flex-wrap gap-2">
        <input className="input search" type="search" placeholder="Buscar campanha" aria-label="Buscar campanha"
          value={query} onChange={event => {setQuery(event.target.value); setPage(0);}} />
        <Button size="sm" variant="outline" onClick={configure}><Columns3 size={15} />Selecionar colunas</Button>
      </div>
    </header>
    <div className="table-scroll" role="region" aria-label="Tabela rolável de campanhas" tabIndex="0">
      <Table>
        <TableHeader><TableRow>
          {['name', ...columns].map(key => <TableHead key={key} scope="col"
            aria-sort={sort.key === key ? (sort.desc ? 'descending' : 'ascending') : undefined}
            className={Object.hasOwn(indicators, key) ? 'numeric' : ''}>
            <button type="button" onClick={() => sortBy(key)}>
              {key === 'name' ? 'Campanha' : columnTitles[key]}
              {sort.key === key && (sort.desc ? <ArrowDown size={12} /> : <ArrowUp size={12} />)}
            </button>
          </TableHead>)}
        </TableRow></TableHeader>
        <TableBody>{visible.slice(current * limit, (current + 1) * limit).map(campaign => <TableRow key={campaign.id}>
          <TableCell><button type="button" className="campaign-link" onClick={() => open(campaign.id)}>{campaign.name}</button></TableCell>
          {columns.map(key => <TableCell className={Object.hasOwn(indicators, key) ? 'numeric' : ''} key={key}>
            {cell(campaign, key)}
          </TableCell>)}
        </TableRow>)}</TableBody>
      </Table>
    </div>
    {visible.length ? <div className="pagination">
      <span>{visible.length} {visible.length === 1 ? 'campanha' : 'campanhas'}</span>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="ghost" disabled={current === 0} onClick={() => setPage(current - 1)}>Anterior</Button>
        <span>{current + 1} / {maxPage + 1}</span>
        <Button size="sm" variant="ghost" disabled={current >= maxPage} onClick={() => setPage(current + 1)}>Próxima</Button>
      </div>
    </div> : <p className="empty">Nenhuma campanha no recorte.</p>}
  </section>;
}

function ProfileEditor({profile, profiles, save, currentGroup, status}) {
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
    status('Perfil salvo.');
  }
  return <>
    <div className="profile-tabs" aria-label="Opções de personalização">
      {Object.entries({modules:'Módulos', metrics:'Indicadores', columns:'Colunas'}).map(([key, label]) =>
        <Button key={key} size="sm" variant={group === key ? 'default' : 'outline'} aria-pressed={group === key}
          onClick={() => setGroup(key)}>{label}</Button>)}
    </div>
    <div className="checklist">{Object.entries(sets[group]).map(([key, label]) => <label key={key}>
      <Checkbox checked={profile[group].includes(key)} disabled={group === 'columns' && profile.columns.length >= 14 &&
        !profile.columns.includes(key) || group === 'metrics' && profile.metrics.length >= 6 && !profile.metrics.includes(key)}
        onCheckedChange={checked => toggle(key, checked)} />{label}
    </label>)}</div>
    <div className="profile-actions">
      <label className="field"><span>Nome do perfil</span><input aria-label="Nome do perfil" className="input" maxLength={36} value={name}
        onChange={event => setName(event.target.value)} placeholder="Ex. Acompanhamento mensal" /></label>
      <Button variant="outline" disabled={!name.trim()} onClick={storeProfile}>Salvar perfil</Button>
    </div>
    {profiles.length > 0 && <ul className="saved-profiles">{profiles.map(item => <li key={item.name}>
      <Button variant="secondary" size="sm" onClick={() => {save({profile: item.value}); status('Perfil aplicado.');}}>{item.name}</Button>
      <Button variant="ghost" size="icon" aria-label={'Excluir perfil ' + item.name}
        onClick={() => save({profiles: profiles.filter(profile => profile !== item)})}><X size={14} /></Button>
    </li>)}</ul>}
    <Button variant="ghost" onClick={() => save({profile: defaultProfile})}>Restaurar padrão</Button>
  </>;
}

function Metadata({entries}) {
  return <dl className="metadata">{entries.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

function MetricMethod({name, total}) {
  const [label, , description] = indicators[name];
  const operands = name === 'cpr' ? [['Investimento comparável', total.cprInvestment, 'spend'], ['Resultados comparáveis', total.cprResults, 'result']]
    : name === 'cpl' ? [['Investimento vinculado', total.cplLinkedInvestment, 'spend'], ['Pares vinculados', total.cplLinkedLeads, 'leads']]
    : name === 'cplConsolidated' ? [['Investimento de inscrição e captação', total.cplConsolidatedInvestment, 'spend'],
      ['Pares pagos distintos', total.cplConsolidatedLeads, 'leads']] : [];
  return <><p>{description}</p><Metadata entries={[[label, formatValue(name, total[name])],
    ...operands.map(([caption, value, key]) => [caption, formatValue(key,value)])]} /></>;
}

function App() {
  const [preferences, savePreferences] = useState(loadPreferences);
  const [scope, setScope] = useState(dateRange);
  const [section, setSection] = useState('overview');
  const [metric, setMetric] = useState('spend');
  const [advanced, setAdvanced] = useState(false);
  const [modal, setModal] = useState(null);
  const [guideStep, setGuideStep] = useState(0);
  const [announcement, announce] = useState('');
  const heading = useRef(null);
  const first = useRef(true);
  const hasPortal = location.protocol !== 'file:' && document.querySelector('meta[name="editions-portal"]') != null;
  const view = useMemo(() => explorer.view(scope), [scope]);
  const {profile, theme, profiles} = preferences;
  const activePage = pages.find(page => page[0] === section);
  const openCampaign = id => setModal({kind:'campaign', id});
  const explain = name => setModal({kind:'metric', name});
  const configure = (group = 'modules') => setModal({kind:'profile', group});
  const apply = patch => savePreferences(previous => ({...previous, ...patch}));
  const nav = next => setSection(next);
  const changeScope = next => {setScope(next); announce('Recorte atualizado.');};
  const select = (key, value) => changeScope(setFacet(scope, key, value));
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {localStorage.setItem(storageKey, JSON.stringify(preferences));} catch {}
  }, [preferences, theme]);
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
    link.download = 'databuilder-investimento-mensal.csv';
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
    return <Breakdown rows={view.breakdown(dimension)} total={view.total} title={title}
      onSelect={value => select(dimension, value)} />;
  }
  const trend = <Trend series={view.series} metric={metric} onMetric={setMetric} onMonth={chooseMonth} />;
  const campaign = modal?.kind === 'campaign' ? view.rows.find(row => row.id === modal.id) : null;
  const creative = modal?.kind === 'creative' ? view.ads.find(ad => ad.id === modal.id) : null;
  const table = <CampaignTable campaigns={view.rows} columns={profile.columns} open={openCampaign}
    configure={() => configure('columns')} />;
  const hierarchy = section === 'media' ? ['platform', 'account'] : ['type', 'initiative'];
  const focusDimension = scope[hierarchy[0]] ? hierarchy[1] : hierarchy[0];
  const sectionTitle = modal?.kind === 'profile' ? 'Minha experiência' : modal?.kind === 'metric'
    ? indicators[modal.name][0] : campaign ? campaign.name : creative ? 'Detalhes do criativo'
    : modal?.kind === 'guide' ? guide[guideStep][0] : 'Metodologia';
  const visibleModules = profile.modules;

  return <>
    <a className="skip-link" href="#workspace">Pular para o painel</a>
    <div className="app-shell">
      <aside className="rail">
        <Brand />
        <nav className="rail-nav" aria-label="Seções do painel">
          {pages.map(([key, label, Icon]) => <button type="button" key={key}
            aria-current={section === key ? 'page' : undefined} onClick={() => nav(key)}>
            <Icon size={19} aria-hidden="true" /><span>{label}</span>
          </button>)}
        </nav>
        <footer className="rail-footer">
          <button type="button" onClick={() => setModal({kind:'methods'})}><BookOpen size={17} /> Metodologia</button>
          {hasPortal && <a href="../"><ArrowLeft size={17} /> Ver edições</a>}
        </footer>
      </aside>
      <div className="app-body">
        <header className="top-bar">
          <button className="edition-note" type="button" onClick={() => setModal({kind:'methods'})}>
            <span aria-hidden="true" /> Dados sintéticos
          </button>
          <div className="top-actions">
            <Button variant="ghost" size="sm" onClick={() => {setGuideStep(0); setModal({kind:'guide'});}}>Guia</Button>
            <Button id="preferences" variant="outline" size="sm" aria-label="Personalizar" onClick={() => configure()}>
              <Columns3 size={15} /> <span>Personalizar</span>
            </Button>
            <Button variant="outline" size="icon" aria-label={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
              onClick={() => apply({theme: theme === 'dark' ? 'light' : 'dark'})}>
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </Button>
            <Button size="sm" variant="outline" onClick={download} disabled={!view.total.observations}>
              <Download size={15} /> <span>CSV</span>
            </Button>
          </div>
        </header>
        <main id="workspace" className="workspace">
          <header className="page-heading">
            <div><h1 ref={heading} tabIndex="-1">{activePage[1]}</h1><p>{activePage[3]}</p></div>
            <span className="edition-label">Developer Edition</span>
          </header>
          <Filters scope={scope} update={changeScope} expanded={advanced} toggleExpanded={() => setAdvanced(!advanced)}
            reset={() => changeScope(dateRange)} />
          <p className="sr-only" role="status">{announcement}</p>
          <div className="view-content" key={section}>
            {section === 'overview' && <>
              {visibleModules.includes('indicators') && profile.metrics.length > 0 &&
                <MetricBand keys={profile.metrics} total={view.total} onExplain={explain} />}
              <div className="analysis-grid">
                {visibleModules.includes('trend') && trend}
                {visibleModules.includes('distribution') && breakdown('platform','Distribuição por canal')}
              </div>
              {visibleModules.includes('results') && <ResultGroups groups={view.breakdown('objective')} onSelect={value => select('objective', value)} />}
              {visibleModules.includes('campaigns') && table}
              {visibleModules.length === 0 && <p className="panel empty">Ative módulos em Personalizar para preencher esta visão.</p>}
            </>}
            {['media', 'initiatives'].includes(section) && <>
              <div className="hierarchy"><button type="button" onClick={() => select(hierarchy[0], '')}>{activePage[1]}</button>
                {hierarchy.filter(key => scope[key]).map(key => <span key={key}><ChevronRight size={13} />{scope[key]}</span>)}</div>
              <div className="analysis-grid">{trend}{breakdown(focusDimension, dimensions[focusDimension] + ' no recorte')}</div>
              <h2 className="section-title">Resultados por objetivo</h2>
              <ResultGroups groups={view.breakdown('objective')} onSelect={value => select('objective', value)} />
              {table}
            </>}
            {section === 'campaigns' && table}
            {section === 'creatives' && <section className="creative-grid" aria-label="Criativos filtrados">
              {view.ads.length ? view.ads.map(ad => <button type="button" className="creative-card panel" key={ad.id}
                aria-label={'Abrir peça ' + (ad.variant + 1) + ' · ' + ad.campaign.name}
                onClick={() => setModal({kind:'creative', id: ad.id})}>
                <CreativeArt ad={ad} /><span className="creative-caption">{ad.campaign.name}<small>{ad.campaign.platform}</small></span>
              </button>) : <p className="panel empty">Nenhum criativo no recorte.</p>}
            </section>}
          </div>
          <footer className="workspace-footer">
            <span>Dados de demonstração · Motor analítico determinístico</span>
            {hasPortal && <a href="../databuilder.html" download>HTML offline</a>}
          </footer>
        </main>
      </div>
    </div>
    <Dialog open={modal != null} onOpenChange={open => {if (!open) setModal(null);}}>
      {modal && <DialogContent className="app-dialog">
        <DialogHeader><DialogTitle>{sectionTitle}</DialogTitle>
          <DialogDescription>{modal.kind === 'profile' ? 'Preferências salvas neste navegador.'
            : modal.kind === 'guide' ? 'Passo ' + (guideStep + 1) + ' de ' + guide.length
            : 'DataBuilder · recorte sintético'}</DialogDescription>
        </DialogHeader>
        {modal.kind === 'profile' && <ProfileEditor key={modal.group} profile={profile} profiles={profiles}
          currentGroup={modal.group} save={apply} status={announce} />}
        {modal.kind === 'metric' && <MetricMethod name={modal.name} total={view.total} />}
        {modal.kind === 'methods' && <>
          <p>O painel usa dados integralmente sintéticos e calcula os indicadores no navegador, a partir do mesmo modelo da API local.</p>
          <p>Um traço indica ausência de cobertura, resultados de objetivos incompatíveis ou denominador indisponível. Zero é um valor observado.</p>
          <Metadata entries={Object.entries(indicators).map(([, [label, , description]]) => [label, description])} />
        </>}
        {modal.kind === 'guide' && <>
          <p>{guide[guideStep][1]}</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" disabled={guideStep === 0} onClick={() => setGuideStep(guideStep - 1)}>Anterior</Button>
            {guideStep < guide.length - 1 && <Button onClick={() => setGuideStep(guideStep + 1)}>Próximo</Button>}
            <Button variant="secondary" asChild><a href={guide[guideStep][2]} onClick={() => setModal(null)}>Ir à seção</a></Button>
          </div>
        </>}
        {campaign && <>
          <Metadata entries={[[dimensions.platform,campaign.platform],[dimensions.account,campaign.account],
            [dimensions.initiative,campaign.initiative],[dimensions.objective,campaign.objective],
            ...['spend','imp','result','cpr','leads','leadsLinked','leadsAdditional','cpl','cplConsolidated']
              .map(key => [indicators[key][0], formatValue(key, campaign.metrics[key])])]} />
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => exploreCampaign(campaign.id, 'overview')}>Abrir recorte</Button>
            <Button variant="outline" onClick={() => exploreCampaign(campaign.id, 'creatives')}>Ver criativos</Button>
          </div>
        </>}
        {creative && <>
          <CreativeArt ad={creative} />
          <Metadata entries={Object.entries(creative.utm).map(([key,value]) => ['utm_' + key, value])} />
          <Button onClick={() => openCampaign(creative.campaignId)}>Ver campanha</Button>
        </>}
      </DialogContent>}
    </Dialog>
  </>;
}

createRoot(document.querySelector('#root')).render(<App />);
