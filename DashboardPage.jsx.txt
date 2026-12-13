import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import { ChartCard, BarList, TrendChart } from '../components/Charts.jsx';
import { StatTile, StatusBadge, EmptyState, PageHeader } from '../components/UI.jsx';
import { loadSampleData } from '../store/enquiryStore.js';
import { familyName } from '../store/products.js';
import {
  useEnquiries, byProduct, byStatus, countBy, dailySeries, dayKey, todayKey, fmtDate, timeAgo, conversionRate, initials,
} from '../store/helpers.js';

function monthStats(list) {
  const now = new Date();
  const thisStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  // Same number of days into last month, for a fair comparison.
  const lastSameDay = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate(), 23, 59, 59);
  const thisMonth = list.filter((e) => new Date(e.createdAt) >= thisStart).length;
  const lastMonth = list.filter((e) => {
    const d = new Date(e.createdAt);
    return d >= lastStart && d <= lastSameDay;
  }).length;
  return { thisMonth, lastMonth };
}

export default function DashboardPage() {
  const { list, loading } = useEnquiries();
  const navigate = useNavigate();
  const [days, setDays] = useState(30);

  const data = useMemo(() => {
    const from = new Date();
    from.setDate(from.getDate() - (days - 1));
    const inRange = list.filter((e) => dayKey(e.createdAt) >= dayKey(from));
    const today = todayKey();
    return {
      inRange,
      series: dailySeries(list, dayKey(from), today),
      products: byProduct(inRange),
      statuses: byStatus(inRange),
      types: countBy(inRange, (e) => e.type),
      newCount: list.filter((e) => e.status === 'new').length,
      todayCount: list.filter((e) => dayKey(e.createdAt) === today).length,
      followUps: list
        .filter((e) => e.followUpAt && e.followUpAt <= today && !['converted', 'lost'].includes(e.status))
        .sort((a, b) => a.followUpAt.localeCompare(b.followUpAt)),
      month: monthStats(list),
    };
  }, [list, days]);

  if (loading) return null;

  if (!list.length) {
    return (
      <>
        <PageHeader title="Welcome to Rukmani Auto Admin" subtitle="Enquiries from the website forms will appear here." />
        <section className="adm-card">
          <EmptyState
            title="No enquiries yet"
            text="When a customer submits the “Book Now” form or the Contact page form, it shows up here instantly. Want to see how the panel looks first? Load sample data (you can remove it later in Settings)."
          >
            <div className="adm-row-gap">
              <button type="button" className="adm-btn adm-btn--primary" onClick={() => loadSampleData()}>
                <Icon name="sparkle" size={18} /> Load sample data
              </button>
              <a className="adm-btn adm-btn--ghost" href="/contact" target="_blank" rel="noopener noreferrer">
                <Icon name="external" size={18} /> Open Contact page
              </a>
            </div>
          </EmptyState>
        </section>
      </>
    );
  }

  const { month } = data;
  const delta = month.thisMonth - month.lastMonth;
  const trend = month.lastMonth
    ? { dir: delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat', text: `${delta > 0 ? '+' : ''}${Math.round((delta / month.lastMonth) * 100)}%` }
    : null;
  const converted = data.inRange.filter((e) => e.status === 'converted').length;

  return (
    <>
      <PageHeader title="Dashboard" subtitle={`Overview of website enquiries · ${fmtDate(new Date().toISOString())}`}>
        <div className="adm-seg" role="tablist" aria-label="Date range">
          {[7, 30, 90].map((d) => (
            <button key={d} type="button" role="tab" aria-selected={days === d} className={days === d ? 'is-on' : ''} onClick={() => setDays(d)}>
              {d} days
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="adm-stats">
        <StatTile label="Total enquiries" value={list.length} icon="inbox" hint={`${data.inRange.length} in last ${days} days`} />
        <StatTile label="New · needs action" value={data.newCount} icon="clock" hint={`${data.todayCount} received today`} />
        <StatTile label="This month" value={month.thisMonth} icon="chart" trend={trend} hint={trend ? 'vs same days last month' : 'first month of data'} />
        <StatTile label="Conversion rate" value={`${conversionRate(data.inRange)}%`} icon="check" hint={`${converted} converted in last ${days} days`} />
      </div>

      <div className="adm-grid adm-grid--2-1">
        <ChartCard title="Enquiries per day" subtitle={`Last ${days} days`} rows={data.series.filter((d) => d.value).map((d) => ({ ...d }))} valueLabel="Enquiries">
          <TrendChart series={data.series} />
        </ChartCard>
        <ChartCard title="Sales pipeline" subtitle="Current status of enquiries in range" rows={data.statuses}>
          <BarList rows={data.statuses} onSelect={(r) => navigate(`/admin/enquiries?status=${r.key}`)} />
        </ChartCard>
      </div>

      <div className="adm-grid adm-grid--2">
        <ChartCard title="Enquiries by product" subtitle="Which vehicles customers ask about" rows={data.products}>
          <BarList rows={data.products} onSelect={(r) => navigate(`/admin/enquiries?product=${r.key}`)} />
        </ChartCard>
        <ChartCard title="Enquiry type" subtitle="What customers want" rows={data.types}>
          <BarList rows={data.types} />
        </ChartCard>
      </div>

      <div className="adm-grid adm-grid--2-1">
        <section className="adm-card">
          <header className="adm-card__head">
            <div>
              <h3>Latest enquiries</h3>
              <p>Most recent website submissions</p>
            </div>
            <Link to="/admin/enquiries" className="adm-link">
              View all <Icon name="chevronRight" size={16} />
            </Link>
          </header>
          <ul className="adm-feed">
            {list.slice(0, 7).map((e) => (
              <li key={e.id}>
                <Link to={`/admin/enquiries?open=${e.id}`} className="adm-feed__item">
                  <span className="adm-avatar adm-avatar--sm">{initials(e.name)}</span>
                  <span className="adm-feed__main">
                    <strong>{e.name || 'Unknown'}</strong>
                    <small>
                      {[e.model || familyName(e.product), e.city].filter(Boolean).join(' · ')}
                    </small>
                  </span>
                  <span className="adm-feed__meta">
                    <StatusBadge status={e.status} />
                    <small>{timeAgo(e.createdAt)}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="adm-card">
          <header className="adm-card__head">
            <div>
              <h3>Follow-ups due</h3>
              <p>Today and overdue</p>
            </div>
          </header>
          {data.followUps.length ? (
            <ul className="adm-feed">
              {data.followUps.slice(0, 7).map((e) => (
                <li key={e.id}>
                  <Link to={`/admin/enquiries?open=${e.id}`} className="adm-feed__item">
                    <span className={`adm-due${e.followUpAt < todayKey() ? ' is-late' : ''}`}>
                      <Icon name="clock" size={16} />
                    </span>
                    <span className="adm-feed__main">
                      <strong>{e.name}</strong>
                      <small>{e.mobile}</small>
                    </span>
                    <span className="adm-feed__meta">
                      <small className={e.followUpAt < todayKey() ? 'adm-text-late' : ''}>
                        {e.followUpAt < todayKey() ? 'Overdue · ' : 'Today · '}
                        {fmtDate(e.followUpAt)}
                      </small>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="adm-chart-empty">No follow-ups due. Set a follow-up date on any enquiry.</p>
          )}
        </section>
      </div>
    </>
  );
}
