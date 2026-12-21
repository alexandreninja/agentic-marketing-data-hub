import {displayLabel, t} from './locale.mjs';
import {useEffect, useId, useRef, useState} from 'react';
import {ChartNoAxesColumn, ChevronRight, CircleHelp, Eye, ImageIcon, Users, Wallet, Target, SearchX} from 'lucide-react';
import {Empty, EmptyDescription, EmptyHeader, EmptyTitle} from './ui/empty';
import {Button} from './ui/button';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from './ui/card';
import {channels, formatValue, indicators, money, monthName, portion, shortNumber} from './analytics.mjs';

const chartMetrics = ['spend', 'imp', 'native', 'leads', 'result', 'cplConsolidated'];
const accents = ['var(--chart-1)', 'var(--chart-4)', 'var(--chart-2)', 'var(--chart-3)'];

export function NoData({title, description, children}) {
  return <Empty className="panel">
    <EmptyHeader role="status">
      <SearchX aria-hidden="true" />
      <EmptyTitle>{title}</EmptyTitle>
      <EmptyDescription>{description}</EmptyDescription>
    </EmptyHeader>
    {children}
  </Empty>;
}

const metricIcons = {spend: Wallet, imp: Eye, leads: Users, cplConsolidated: Target};

function MonthBars({series, scope, metric}) {
  const first = Number(scope.start.slice(5, 7)), last = Number(scope.end.slice(5, 7));
  const months = Array.from({length:last - first + 1}, (_, index) =>
    scope.start.slice(0, 5) + String(first + index).padStart(2, '0'));
  const values = months.map(month => series.find(row => row.month === month)?.[metric]);
  const peak = Math.max(1, ...values.filter(value => value != null));
  return <span className="mini-series" aria-hidden="true">
    {values.map((value, i) => <i key={months[i]} style={{height:value == null ? 0 : 'max(1px, ' + (value / peak * 100) + '%)'}} />)}
  </span>;
}

export function MetricBand({total, keys, onExplain, series, scope}) {
  return <section className="metric-band" aria-label={t('Indicadores', 'Metrics')}>
    {keys.map((key, index) => {
      const Icon = metricIcons[key] || ChartNoAxesColumn;
      return <button aria-haspopup="dialog" style={{'--accent': accents[index % accents.length]}} type="button" key={key} onClick={() => onExplain(key)}
      className={'metric-tile' + (index === 0 ? ' metric-first' : '')}>
      <span className="metric-label"><Icon size={17} aria-hidden="true" />{indicators[key][0]}
        <CircleHelp size={15} aria-hidden="true" />
      </span>
      <strong data-metric={key} data-raw={total[key] ?? ''}>{formatValue(key, total[key])}</strong>
      <span className="series-caption"><MonthBars series={series} scope={scope} metric={key} /><span>{t('Por mês', 'By month')}</span></span>
      <span className="sr-only">{total[key] == null ? t('Indisponível. ', 'Unavailable. ') : ''}{t('Ver definição', 'View definition')}</span>
    </button>;})}
  </section>;
}

export function Trend({series, metric, onMetric, onMonth, scope}) {
  const gradient = useId();
  const title = useId();
  const canvas = useRef(null);
  const [width, setWidth] = useState(690);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(240, Math.round(entry.contentRect.width))));
    observer.observe(canvas.current);
    return () => observer.disconnect();
  }, []);
  const height = width < 420 ? 184 : 218, left = 55, right = 16, top = 14, bottom = 29;
  // A month without observations must leave a gap, never a fabricated zero.
  const plots = [];
  const firstMonth = Number(scope.start.slice(5, 7)), lastMonth = Number(scope.end.slice(5, 7));
  for (let i = firstMonth; i <= lastMonth; i++) {
    const month = scope.start.slice(0, 5) + String(i).padStart(2, '0');
    plots.push({month, value: series.find(row => row.month === month)?.[metric] ?? null});
  }
  const [inspected, inspect] = useState(null);
  const selected = plots.findIndex(point => point.month === inspected);
  const label = point => monthName(point.month) + ' · ' + (point.value == null
    ? t('Indisponível', 'Unavailable') : formatValue(metric, point.value));
  const actual = plots.filter(point => point.value != null);
  const unit = indicators[metric][1] === 'money' ? 100 : 1;
  const peak = Math.max(1, ...actual.map(point => point.value)) / unit;
  const step = Math.max(1, 10 ** Math.floor(Math.log10(peak)) / 2);
  const max = Math.ceil(peak / step) * step * unit;
  const x = index => plots.length === 1 ? width / 2 : left + index * (width - left - right) / (plots.length - 1);
  const y = value => height - bottom - value / max * (height - top - bottom);
  const path = plots.map((point, index) => point.value == null ? ''
    : (index > 0 && plots[index - 1].value != null ? 'L' : 'M') + x(index) + ' ' + y(point.value)).join(' ');
  const area = actual.length > 1 && actual.length === plots.length
    ? path + ' L' + x(plots.length - 1) + ' ' + y(0) + ' L' + x(0) + ' ' + y(0) + ' Z' : '';
  return <Card className="panel trend-panel">
    <CardHeader className="panel-head">
      <div>
        <CardTitle role="heading" aria-level={2} className="panel-title">{t('Evolução mensal', 'Monthly trend')}</CardTitle>
        <CardDescription>{selected >= 0 ? label(plots[selected]) : t('Selecione um mês para filtrar o painel.', 'Choose a month to filter the dashboard.')}</CardDescription>
      </div>
      <label><span className="sr-only">{t('Indicador do gráfico', 'Chart metric')}</span>
        <select className="input chart-select" value={metric} onChange={event => onMetric(event.target.value)}>
          {chartMetrics.map(key => <option key={key} value={key}>{indicators[key][0]}</option>)}
        </select>
      </label>
    </CardHeader>
    <CardContent><div ref={canvas}>
      {actual.length ? <>
        <div className="trend-plot"><svg className="trend-svg" role="img" aria-labelledby={title} viewBox={'0 0 ' + width + ' ' + height}>
          <title id={title}>{indicators[metric][0]} {t('por mês. Selecione o mês no gráfico ou em Valores por mês.', 'by month. Select a month on the chart or under Monthly values.')}</title>
          <defs><linearGradient id={gradient} x1="0%" x2="0%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="var(--chart-1)" stopOpacity=".36" />
            <stop offset="100%" stopColor="var(--chart-1)" stopOpacity=".015" />
          </linearGradient></defs>
          {(max < 4 ? [0, 1] : [0, .25, .5, .75, 1]).map(factor => <g key={factor}>
            <line className="grid-line" x1={left} x2={width - right} y1={y(max * factor)} y2={y(max * factor)} />
            <text x={left - 8} y={y(max * factor) + 4} textAnchor="end">
              {shortNumber(max * factor / unit)}
            </text>
          </g>)}
          {area && <path d={area} fill={'url(#' + gradient + ')'} />}
          <path className="series-line" key={metric} pathLength="1" d={path} fill="none" stroke="var(--chart-1)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          {selected >= 0 && <line className="inspection-line" x1={x(selected)} x2={x(selected)} y1={top} y2={y(0)} />}
          {plots.map((point, index) => <g key={point.month}>
            {point.value != null && <circle cx={x(index)} cy={y(point.value)} r={selected === index ? 6 : 4}
              stroke="var(--surface)" strokeWidth="1.5" fill="var(--chart-1)">
              <title>{monthName(point.month)} · {formatValue(metric, point.value)}</title>
            </circle>}
            {(width > 410 || index % 2 === 0 || plots.length < 7) &&
              <text x={x(index)} y={height - 5} textAnchor="middle">{monthName(point.month)}</text>}
          </g>)}
        </svg>
          {plots.map((point, index) => {
            const slot = (width - left - right) / Math.max(1, plots.length - 1);
            return <button type="button" className="month-target" key={point.month}
              aria-label={t('Filtrar ', 'Filter ') + label(point)}
              style={{left: x(index) / width * 100 + '%', width: Math.min(32, slot) / width * 100 + '%'}}
              onKeyDown={event => {
                const offset = {ArrowLeft:-1, ArrowRight:1}[event.key];
                if (!offset) return;
                event.preventDefault();
                const siblings = event.currentTarget.parentElement.querySelectorAll('.month-target');
                siblings[Math.min(plots.length - 1, Math.max(0, index + offset))].focus();
              }}
              onFocus={() => inspect(point.month)} onBlur={() => inspect(null)}
              onPointerEnter={() => inspect(point.month)} onPointerLeave={() => inspect(null)}
              onClick={() => {inspect(null); onMonth(point.month);}} />;
          })}
        </div>
        <details className="chart-details">
          <summary>{t('Valores por mês', 'Monthly values')}</summary>
          <div className="month-grid">
            {plots.map(point => <Button key={point.month} variant="outline" onClick={() => onMonth(point.month)}>
              {label(point)}
            </Button>)}
          </div>
        </details>
      </> : <NoData title={t('Indicador indisponível', 'Metric unavailable')} description={indicators[metric][2]} />}
    </div></CardContent>
  </Card>;
}

export function Breakdown({rows, total, title, onSelect, byChannel}) {
  const id = useId();
  const items = rows.map(({label, metrics}, index) => ({
    label, value: money(metrics.spend),
    share: total.spend ? metrics.spend / total.spend : null,
    color: accents[(channels.includes(label) ? channels.indexOf(label) : index) % accents.length],
  }));
  return <Card className="panel breakdown-panel">
    <CardHeader>
      <CardTitle className="panel-title" role="heading" aria-level={2}>{title}</CardTitle>
      <CardDescription>{t('Selecione um grupo para filtrar o investimento.', 'Select a group to filter spend.')}</CardDescription>
    </CardHeader>
    <CardContent>
      {byChannel && total.spend > 0 && <div className="channel-summary">
        <span>{t('Investimento no recorte', 'Spend in selection')}</span><strong>{money(total.spend)}</strong>
        <div className="share-track" aria-hidden="true">{items.map(item =>
          <i key={item.label} style={{width: item.share * 100 + '%', backgroundColor:item.color}} />)}</div>
      </div>}
      {items.length ? <ol className="breakdown-list">
        {items.map(({value, share, label, color}, index) => <li key={label}>
          <button type="button" className="breakdown-row"
            aria-label={t('Explorar ', 'Explore ') + displayLabel(label)} aria-describedby={id + index} onClick={() => onSelect(label)}>
            <span className="dot" style={{backgroundColor: color}} />
            <strong>{displayLabel(label)}</strong>
            <span id={id + index} className="bar-end">
              <span>{value}</span>{share != null ? portion(share) : '—'}
            </span>
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </li>)}
      </ol> : <p className="empty">{t('Nenhum grupo no recorte.', 'No groups in this selection.')}</p>}
    </CardContent>
  </Card>;
}

export function CreativeArt({ad}) {
  return <div className={'creative-art creative-' + (ad.variant % 3)}>
    <ImageIcon size={21} aria-hidden="true" />
    <span>{displayLabel(ad.campaign.initiative)}</span>
    <small>{t('Peça sintética', 'Synthetic creative')} {ad.variant + 1}</small>
  </div>;
}

export function ResultGroups({groups, onSelect}) {
  return <div className="results-grid">
    {groups.map(({label, metrics}) => <Card className="panel result-card" key={label}>
      <CardHeader><CardTitle>{displayLabel(label)}</CardTitle><CardDescription>{money(metrics.spend)} {t('investidos', 'spent')}</CardDescription></CardHeader>
      <CardContent>
        <dl>
          {['result', 'cpr', 'leads', 'cplConsolidated'].map(key => <div key={key}>
            <dt>{indicators[key][0]}</dt><dd>{formatValue(key, metrics[key])}</dd>
          </div>)}
        </dl>
        <Button variant="outline" size="sm" onClick={() => onSelect(label)}>{t('Filtrar objetivo', 'Filter by objective')}</Button>
      </CardContent>
    </Card>)}
  </div>;
}
