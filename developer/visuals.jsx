import {useEffect, useId, useRef, useState} from 'react';
import {ArrowDownRight, ChevronRight, ImageIcon} from 'lucide-react';
import {Button} from './ui/button';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from './ui/card';
import {channels, formatValue, indicators, money, monthName, portion, shortNumber} from './analytics.mjs';

const chartMetrics = ['spend', 'imp', 'native', 'leads', 'result', 'cplConsolidated'];
const accents = ['var(--chart-1)', 'var(--chart-4)', 'var(--chart-2)', 'var(--chart-3)'];

export function MetricBand({total, keys, onExplain}) {
  return <section className="metric-band" aria-label="Indicadores">
    {keys.map((key, index) => <button type="button" key={key} onClick={() => onExplain(key)}
      className={'metric-tile' + (index === 0 ? ' metric-first' : '')}>
      <span className="metric-label">{indicators[key][0]} <ArrowDownRight size={13} aria-hidden="true" /></span>
      <strong data-metric={key} data-raw={total[key] ?? ''}>{formatValue(key, total[key])}</strong>
    </button>)}
  </section>;
}

export function Trend({series, metric, onMetric, onMonth, preview = false}) {
  const gradient = useId();
  const title = useId();
  const canvas = useRef(null);
  const [width, setWidth] = useState(690);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(240, Math.round(entry.contentRect.width))));
    observer.observe(canvas.current);
    return () => observer.disconnect();
  }, []);
  const height = width < 420 ? 180 : 215, left = 44, right = 11, top = 14, bottom = 28;
  const plots = series.map(row => ({month: row.month, value: row[metric]}));
  const actual = plots.filter(point => point.value != null);
  const max = Math.max(1, ...actual.map(point => point.value));
  const x = index => plots.length === 1 ? width / 2 : left + index * (width - left - right) / (plots.length - 1);
  const y = value => height - bottom - value / max * (height - top - bottom);
  const path = plots.map((point, index) => point.value == null ? ''
    : (index > 0 && plots[index - 1].value != null ? 'L' : 'M') + x(index) + ' ' + y(point.value)).join(' ');
  const area = actual.length > 1 && actual.length === plots.length
    ? path + ' L' + x(plots.length - 1) + ' ' + y(0) + ' L' + x(0) + ' ' + y(0) + ' Z' : '';
  return <Card className="panel trend-panel">
    <CardHeader className="panel-head">
      <div>
        <CardTitle className="panel-title">Evolução mensal</CardTitle>
        <CardDescription>{preview ? 'Valores calculados no recorte atual.' : 'Selecione um mês para aprofundar o recorte.'}</CardDescription>
      </div>
      <label><span className="sr-only">Indicador do gráfico</span>
        <select className="input chart-select" value={metric} onChange={event => onMetric(event.target.value)}>
          {chartMetrics.map(key => <option key={key} value={key}>{indicators[key][0]}</option>)}
        </select>
      </label>
    </CardHeader>
    <CardContent><div ref={canvas}>
      {actual.length ? <>
        <svg className="trend-svg" role="img" aria-labelledby={title} viewBox={'0 0 ' + width + ' ' + height}>
          <title id={title}>{indicators[metric][0]} por mês. Consulte Valores por mês para ler cada medida.</title>
          <defs><linearGradient id={gradient} x1="0%" x2="0%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="var(--chart-1)" stopOpacity=".24" />
            <stop offset="100%" stopColor="var(--chart-1)" stopOpacity=".015" />
          </linearGradient></defs>
          {[0, .25, .5, .75, 1].map(factor => <g key={factor}>
            <line className="grid-line" x1={left} x2={width - right} y1={y(max * factor)} y2={y(max * factor)} />
            <text x={left - 8} y={y(max * factor) + 4} textAnchor="end">
              {indicators[metric][1] === 'money' ? shortNumber(max * factor / 100) : shortNumber(max * factor)}
            </text>
          </g>)}
          {area && <path d={area} fill={'url(#' + gradient + ')'} />}
          <path d={path} fill="none" stroke="var(--chart-1)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          {plots.map((point, index) => <g key={point.month}>
            {point.value != null && <circle cx={x(index)} cy={y(point.value)} r="3.7"
              stroke="var(--surface)" strokeWidth="1.5" fill="var(--chart-1)">
              <title>{monthName(point.month)} · {formatValue(metric, point.value)}</title>
            </circle>}
            {(width > 410 || index % 2 === 0 || plots.length < 7) &&
              <text x={x(index)} y={height - 5} textAnchor="middle">{monthName(point.month)}</text>}
          </g>)}
        </svg>
        <details className="chart-details">
          <summary>Valores por mês</summary>
          <div className="month-grid">
            {plots.map(point => <Button key={point.month} variant="outline" onClick={() => onMonth(point.month)}>
              {monthName(point.month)} · {formatValue(metric, point.value)}
            </Button>)}
          </div>
        </details>
      </> : <p className="empty" role="status">Sem valores disponíveis para este indicador no recorte.</p>}
    </div></CardContent>
  </Card>;
}

export function Breakdown({rows, total, title, onSelect, measure = 'spend'}) {
  return <Card className="panel breakdown-panel">
    <CardHeader>
      <CardTitle className="panel-title">{title}</CardTitle>
      <CardDescription>Selecione um grupo para explorar o recorte.</CardDescription>
    </CardHeader>
    <CardContent>
      {rows.length ? <ol className="breakdown-list">
        {rows.map((row, index) => {
          const value = row.metrics[measure];
          const share = total[measure] ? value / total[measure] : 0;
          const colorIndex = channels.includes(row.label) ? channels.indexOf(row.label) : index;
          return <li key={row.label}><button type="button" className="breakdown-row"
            aria-label={'Explorar ' + row.label} onClick={() => onSelect(row.label)}>
            <span className="group-caption"><strong>{row.label}</strong><small>{formatValue(measure, value)}</small></span>
            <span className="bar-track"><span className="bar-fill" style={{
              width: share * 100 + '%',
              backgroundColor: accents[colorIndex % accents.length],
            }} /></span>
            <span className="bar-end">{portion(share)}<ChevronRight size={13} aria-hidden="true" /></span>
          </button></li>;
        })}
      </ol> : <p className="empty">Nenhum grupo no recorte.</p>}
    </CardContent>
  </Card>;
}

export function CreativeArt({ad}) {
  return <div className={'creative-art creative-' + (ad.variant % 3)}>
    <ImageIcon size={21} aria-hidden="true" />
    <span>{ad.campaign.initiative}</span>
    <small>Peça sintética {ad.variant + 1}</small>
  </div>;
}

export function ResultGroups({groups, onSelect}) {
  return <div className="results-grid">
    {groups.map(({label, metrics}) => <Card className="panel result-card" key={label}>
      <CardHeader><CardTitle>{label}</CardTitle><CardDescription>{money(metrics.spend)} investidos</CardDescription></CardHeader>
      <CardContent>
        <dl>
          {['result', 'cpr', 'leads', 'cplConsolidated'].map(key => <div key={key}>
            <dt>{indicators[key][0]}</dt><dd>{formatValue(key, metrics[key])}</dd>
          </div>)}
        </dl>
        <Button variant="outline" size="sm" onClick={() => onSelect(label)}>Filtrar objetivo</Button>
      </CardContent>
    </Card>)}
  </div>;
}
