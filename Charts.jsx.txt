import { useEffect, useMemo, useRef, useState } from 'react';

/*
 * Lightweight SVG charts (no chart library needed).
 * Single-series charts in one blue (#257de0), thin marks with rounded data ends,
 * recessive grid, hover tooltips, and a table view on every ChartCard.
 */

/** Card wrapper with a Chart / Table toggle so every chart has a readable table view. */
export function ChartCard({ title, subtitle, rows, valueLabel = 'Enquiries', children, action }) {
  const [view, setView] = useState('chart');
  const total = rows?.reduce((s, r) => s + r.value, 0) ?? 0;
  return (
    <section className="adm-card adm-chartcard">
      <header className="adm-card__head">
        <div>
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <div className="adm-card__tools">
          {action}
          {rows && (
            <div className="adm-seg" role="tablist" aria-label={`${title} view`}>
              <button type="button" role="tab" aria-selected={view === 'chart'} className={view === 'chart' ? 'is-on' : ''} onClick={() => setView('chart')}>
                Chart
              </button>
              <button type="button" role="tab" aria-selected={view === 'table'} className={view === 'table' ? 'is-on' : ''} onClick={() => setView('table')}>
                Table
              </button>
            </div>
          )}
        </div>
      </header>
      {view === 'chart' || !rows ? (
        children
      ) : (
        <div className="adm-tablewrap adm-tablewrap--compact">
          <table className="adm-tbl">
            <thead>
              <tr>
                <th>Item</th>
                <th className="num">{valueLabel}</th>
                <th className="num">Share</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.key}>
                  <td>{r.label}</td>
                  <td className="num">{r.value}</td>
                  <td className="num">{total ? `${Math.round((r.value / total) * 1000) / 10}%` : '0%'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

/** Horizontal bars, label left, value right, sorted by the caller. */
export function BarList({ rows, max: maxProp, emptyText = 'No data yet', onSelect }) {
  const [hover, setHover] = useState(null);
  const total = rows.reduce((s, r) => s + r.value, 0);
  const max = maxProp ?? Math.max(1, ...rows.map((r) => r.value));
  if (!total) return <p className="adm-chart-empty">{emptyText}</p>;
  return (
    <ul className="adm-bars">
      {rows.map((r) => {
        const share = total ? Math.round((r.value / total) * 1000) / 10 : 0;
        const Tag = onSelect ? 'button' : 'div';
        return (
          <li key={r.key} onMouseEnter={() => setHover(r.key)} onMouseLeave={() => setHover(null)}>
            <Tag
              className={`adm-bars__row${hover === r.key ? ' is-hover' : ''}`}
              {...(onSelect ? { type: 'button', onClick: () => onSelect(r) } : {})}
              title={`${r.label}: ${r.value} (${share}%)`}
            >
              <span className="adm-bars__label">{r.label}</span>
              <span className="adm-bars__track">
                <span className="adm-bars__fill" style={{ width: `${(r.value / max) * 100}%` }} />
              </span>
              <span className="adm-bars__value">
                {r.value}
                <small>{share}%</small>
              </span>
            </Tag>
          </li>
        );
      })}
    </ul>
  );
}

/** Whole-number axis: picks a 1/2/5×10ⁿ step so there are at most 5 gridlines. */
function niceScale(v) {
  const steps = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
  const step = steps.find((s) => Math.ceil(Math.max(v, 1) / s) <= 5) || Math.ceil(v / 5);
  const max = Math.max(step, Math.ceil(v / step) * step);
  const ticks = [];
  for (let t = 0; t <= max; t += step) ticks.push(t);
  return { max, ticks };
}

/** Daily trend: area + 2px line, crosshair and tooltip on hover. */
export function TrendChart({ series, height = 260, label = 'Enquiries' }) {
  const wrap = useRef(null);
  const [hi, setHi] = useState(null);
  const [W, setW] = useState(760);
  // Draw at the real pixel width so text and lines never stretch.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => setW(Math.max(260, Math.round(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const H = height;
  const pad = { l: 36, r: 12, t: 14, b: 28 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const { max, ticks } = niceScale(Math.max(1, ...series.map((d) => d.value)));
  const n = series.length;
  const x = (i) => pad.l + (n <= 1 ? iw / 2 : (i / (n - 1)) * iw);
  const y = (v) => pad.t + ih - (v / max) * ih;

  const { line, area, xTicks } = useMemo(() => {
    const pts = series.map((d, i) => [x(i), y(d.value)]);
    const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
    const area = pts.length ? `${line}L${x(n - 1).toFixed(1)},${pad.t + ih}L${x(0).toFixed(1)},${pad.t + ih}Z` : '';
    const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(W / 110))));
    const xTicks = series.map((d, i) => ({ i, d })).filter(({ i }) => i % every === 0 || i === n - 1);
    return { line, area, xTicks };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [series, max, H, W]);

  const onMove = (e) => {
    const rect = wrap.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const i = Math.round(((px - pad.l) / iw) * (n - 1));
    setHi(Math.max(0, Math.min(n - 1, i)));
  };

  const total = series.reduce((s, d) => s + d.value, 0);
  const short = (k) => new Date(k).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

  return (
    <div className="adm-trend" ref={wrap} onMouseMove={onMove} onMouseLeave={() => setHi(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={`${label} per day, ${total} in total`}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="adm-trend__grid" />
            <text x={pad.l - 8} y={y(t) + 4} className="adm-trend__axis" textAnchor="end">
              {t}
            </text>
          </g>
        ))}
        {xTicks.map(({ i, d }) => (
          <text key={d.key} x={x(i)} y={H - 8} className="adm-trend__axis" textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>
            {short(d.key)}
          </text>
        ))}
        <path d={area} className="adm-trend__area" />
        <path d={line} className="adm-trend__line" />
        {hi != null && (
          <>
            <line x1={x(hi)} x2={x(hi)} y1={pad.t} y2={pad.t + ih} className="adm-trend__cross" />
            <circle cx={x(hi)} cy={y(series[hi].value)} r="5" className="adm-trend__dot" />
          </>
        )}
      </svg>
      {hi != null && (
        <div className="adm-tip" style={{ left: `${(x(hi) / W) * 100}%`, top: `${(y(series[hi].value) / H) * 100}%` }}>
          <strong>{series[hi].value}</strong> {label.toLowerCase()}
          <span>{series[hi].label}</span>
        </div>
      )}
    </div>
  );
}
