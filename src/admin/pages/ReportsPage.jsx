import { useMemo, useState } from 'react';
import Icon from '../components/Icons.jsx';
import { PageHeader, StatTile, EmptyState } from '../components/UI.jsx';
import { ChartCard, TrendChart, BarList } from '../components/Charts.jsx';
import { STATUSES } from '../store/enquiryStore.js';
import { familyName } from '../store/products.js';
import {
  useEnquiries, inDateRange, rangeToDates, dailySeries, countBy, conversionRate, pct, fmtDate, toCSV, download, ENQUIRY_COLUMNS, todayKey, dayKey,
} from '../store/helpers.js';

const PRESETS = [
  { id: '7d', label: '7 days' },
  { id: '30d', label: '30 days' },
  { id: '90d', label: '90 days' },
  { id: 'month', label: 'This month' },
  { id: 'all', label: 'All time' },
];

function presetDates(id, list) {
  if (id === 'month') {
    const d = new Date();
    return { from: dayKey(new Date(d.getFullYear(), d.getMonth(), 1)), to: todayKey() };
  }
  if (id === 'all') {
    const first = list.length ? list.reduce((m, e) => (e.createdAt < m ? e.createdAt : m), list[0].createdAt) : new Date().toISOString();
    return { from: dayKey(first), to: todayKey() };
  }
  return rangeToDates(id);
}

/** Breakdown with count, share, converted and conversion rate per group. */
function breakdown(rows, keyFn, labelFn) {
  return countBy(rows, keyFn, labelFn).map((g) => {
    const members = rows.filter((e) => (keyFn(e) || '—') === g.key);
    const converted = members.filter((e) => e.status === 'converted').length;
    return { ...g, share: pct(g.value, rows.length), converted, rate: `${conversionRate(members)}%` };
  });
}

function BreakdownTable({ title, rows, firstCol }) {
  return (
    <section className="adm-card adm-report-table">
      <header className="adm-card__head">
        <div>
          <h3>{title}</h3>
        </div>
      </header>
      <div className="adm-tablewrap adm-tablewrap--compact">
        <table className="adm-tbl">
          <thead>
            <tr>
              <th>{firstCol}</th>
              <th className="num">Enquiries</th>
              <th className="num">Share</th>
              <th className="num">Converted</th>
              <th className="num">Conv. rate</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key}>
                <td>{r.label}</td>
                <td className="num">{r.value}</td>
                <td className="num">{r.share}</td>
                <td className="num">{r.converted}</td>
                <td className="num">{r.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function ReportsPage() {
  const { list, loading } = useEnquiries();
  const [preset, setPreset] = useState('30d');
  const [custom, setCustom] = useState(null);
  const { from, to } = custom || presetDates(preset, list);

  const r = useMemo(() => {
    const rows = list.filter((e) => inDateRange(e.createdAt, from, to));
    const statusRows = STATUSES.map((s) => {
      const value = rows.filter((e) => e.status === s.id).length;
      return { key: s.id, label: s.label, value, share: pct(value, rows.length), converted: s.id === 'converted' ? value : 0, rate: '—' };
    });
    return {
      rows,
      series: from && to ? dailySeries(rows, from, to) : [],
      product: breakdown(rows, (e) => e.product, familyName),
      model: breakdown(rows, (e) => e.model || 'Not specified'),
      type: breakdown(rows, (e) => e.type),
      source: breakdown(rows, (e) => e.source),
      city: breakdown(rows, (e) => e.city || 'Not given'),
      status: statusRows,
      customers: new Set(rows.map((e) => (e.mobile || e.email || e.id).replace(/\D/g, '').slice(-10) || e.id)).size,
      converted: rows.filter((e) => e.status === 'converted').length,
      lost: rows.filter((e) => e.status === 'lost').length,
    };
  }, [list, from, to]);

  const exportReport = () => {
    const cols = [
      { label: 'Group', value: 'label' },
      { label: 'Enquiries', value: 'value' },
      { label: 'Share', value: 'share' },
      { label: 'Converted', value: 'converted' },
      { label: 'Conversion rate', value: 'rate' },
    ];
    const parts = [
      `Rukmani Auto - Enquiry report,${fmtDate(from)} to ${fmtDate(to)}`,
      `Total enquiries,${r.rows.length}`,
      `Unique customers,${r.customers}`,
      `Converted,${r.converted}`,
      `Conversion rate,${conversionRate(r.rows)}%`,
      '',
      ...[['By product', r.product], ['By model', r.model], ['By enquiry type', r.type], ['By source', r.source], ['By city', r.city], ['By status', r.status]].flatMap(([t, rows]) => [t, toCSV(rows, cols), '']),
    ];
    download(`rukmani-report-${from}-to-${to}.csv`, parts.join('\r\n'));
  };

  const exportRows = () => download(`rukmani-enquiries-${from}-to-${to}.csv`, toCSV(r.rows, ENQUIRY_COLUMNS));

  if (loading) return null;

  return (
    <div className="adm-report">
      <PageHeader title="Reports" subtitle={`${fmtDate(from)} – ${fmtDate(to)}`}>
        <button type="button" className="adm-btn adm-btn--ghost" onClick={() => window.print()}>
          <Icon name="print" size={18} /> Print
        </button>
        <button type="button" className="adm-btn adm-btn--ghost" onClick={exportRows} disabled={!r.rows.length}>
          <Icon name="download" size={18} /> Enquiries CSV
        </button>
        <button type="button" className="adm-btn adm-btn--primary" onClick={exportReport} disabled={!r.rows.length}>
          <Icon name="download" size={18} /> Report CSV
        </button>
      </PageHeader>

      <div className="adm-card adm-rangebar">
        <div className="adm-seg" role="tablist" aria-label="Report period">
          {PRESETS.map((p) => (
            <button key={p.id} type="button" role="tab" aria-selected={!custom && preset === p.id} className={!custom && preset === p.id ? 'is-on' : ''} onClick={() => { setPreset(p.id); setCustom(null); }}>
              {p.label}
            </button>
          ))}
        </div>
        <div className="adm-rangebar__custom">
          <label className="adm-field adm-field--inline">
            <span>From</span>
            <input className="adm-input" type="date" value={from} max={to} onChange={(e) => setCustom({ from: e.target.value, to })} />
          </label>
          <label className="adm-field adm-field--inline">
            <span>To</span>
            <input className="adm-input" type="date" value={to} min={from} max={todayKey()} onChange={(e) => setCustom({ from, to: e.target.value })} />
          </label>
        </div>
      </div>

      {!r.rows.length ? (
        <section className="adm-card">
          <EmptyState title="No enquiries in this period" text="Choose a longer period or check back when new enquiries arrive." />
        </section>
      ) : (
        <>
          <div className="adm-stats">
            <StatTile label="Enquiries" value={r.rows.length} icon="inbox" />
            <StatTile label="Unique customers" value={r.customers} icon="users" />
            <StatTile label="Converted" value={r.converted} icon="check" hint={`${conversionRate(r.rows)}% conversion`} />
            <StatTile label="Lost" value={r.lost} icon="close" hint={pct(r.lost, r.rows.length)} />
          </div>

          <ChartCard title="Daily enquiries" subtitle={`${fmtDate(from)} – ${fmtDate(to)}`} rows={r.series.filter((d) => d.value)}>
            <TrendChart series={r.series} />
          </ChartCard>

          <div className="adm-grid adm-grid--2">
            <ChartCard title="By product" rows={r.product}>
              <BarList rows={r.product} />
            </ChartCard>
            <ChartCard title="Pipeline status" rows={r.status}>
              <BarList rows={r.status} />
            </ChartCard>
          </div>

          <div className="adm-grid adm-grid--2">
            <BreakdownTable title="By product" rows={r.product} firstCol="Product" />
            <BreakdownTable title="By model" rows={r.model} firstCol="Model" />
            <BreakdownTable title="By enquiry type" rows={r.type} firstCol="Type" />
            <BreakdownTable title="By city" rows={r.city} firstCol="City" />
            <BreakdownTable title="By source" rows={r.source} firstCol="Source" />
          </div>
        </>
      )}
    </div>
  );
}
