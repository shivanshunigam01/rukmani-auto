import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import { StatusBadge, EmptyState, PageHeader } from '../components/UI.jsx';
import { normalisePhone } from '../store/enquiryStore.js';
import { useEnquiries, fmtDate, initials, toCSV, download, todayKey } from '../store/helpers.js';

/** One row per customer (grouped by mobile number, or email if there is no mobile). */
function groupCustomers(list) {
  const map = new Map();
  for (const e of [...list].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    const key = normalisePhone(e.mobile) || (e.email || '').toLowerCase() || e.id;
    const c = map.get(key) || { key, enquiries: [], models: new Set() };
    c.enquiries.push(e);
    if (e.model) c.models.add(e.model);
    // Latest details win.
    Object.assign(c, { name: e.name || c.name, mobile: e.mobile || c.mobile, email: e.email || c.email, city: e.city || c.city, state: e.state || c.state, last: e });
    c.first = c.first || e;
    map.set(key, c);
  }
  return [...map.values()]
    .map((c) => ({ ...c, models: [...c.models], converted: c.enquiries.some((e) => e.status === 'converted') }))
    .sort((a, b) => b.last.createdAt.localeCompare(a.last.createdAt));
}

export default function CustomersPage() {
  const { list, loading } = useEnquiries();
  const [q, setQ] = useState('');
  const [onlyRepeat, setOnlyRepeat] = useState(false);
  const customers = useMemo(() => groupCustomers(list), [list]);

  const filtered = customers.filter((c) => {
    if (onlyRepeat && c.enquiries.length < 2) return false;
    const n = q.trim().toLowerCase();
    if (!n) return true;
    return [c.name, c.email, c.city, ...c.models].some((v) => (v || '').toLowerCase().includes(n)) || normalisePhone(c.mobile).includes(n.replace(/\D/g, '') || '§');
  });

  const exportCsv = () =>
    download(
      `rukmani-customers-${todayKey()}.csv`,
      toCSV(filtered, [
        { label: 'Name', value: 'name' },
        { label: 'Mobile', value: 'mobile' },
        { label: 'Email', value: 'email' },
        { label: 'City', value: 'city' },
        { label: 'State', value: 'state' },
        { label: 'Enquiries', value: (c) => c.enquiries.length },
        { label: 'Models interested', value: (c) => c.models.join('; ') },
        { label: 'First enquiry', value: (c) => fmtDate(c.first.createdAt) },
        { label: 'Last enquiry', value: (c) => fmtDate(c.last.createdAt) },
        { label: 'Purchased', value: (c) => (c.converted ? 'Yes' : 'No') },
      ]),
    );

  if (loading) return null;

  return (
    <>
      <PageHeader title="Customers" subtitle={`${customers.length} unique customers · ${customers.filter((c) => c.converted).length} purchased`}>
        <button type="button" className="adm-btn adm-btn--ghost" onClick={exportCsv} disabled={!filtered.length}>
          <Icon name="download" size={18} /> Export CSV
        </button>
      </PageHeader>
      <section className="adm-card adm-card--flush">
        <div className="adm-filters">
          <div className="adm-search">
            <Icon name="search" size={18} />
            <input className="adm-input" type="search" placeholder="Search name, mobile, email, city, model…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search customers" />
          </div>
          <label className="adm-check">
            <input type="checkbox" checked={onlyRepeat} onChange={(e) => setOnlyRepeat(e.target.checked)} />
            <span>Repeat customers only</span>
          </label>
        </div>
        {!filtered.length ? (
          <EmptyState title={customers.length ? 'No matching customers' : 'No customers yet'} text={customers.length ? 'Try a different search.' : 'Customers appear when enquiries come in.'} />
        ) : (
          <div className="adm-tablewrap">
            <table className="adm-tbl adm-tbl--rows">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th className="hide-md">Location</th>
                  <th>Interested in</th>
                  <th className="num">Enquiries</th>
                  <th className="hide-md">Last enquiry</th>
                  <th>Latest status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.key}>
                    <td>
                      <div className="adm-cust">
                        <span className="adm-avatar adm-avatar--sm">{initials(c.name)}</span>
                        <div>
                          <strong className="adm-cell-strong">{c.name || 'Unknown'}</strong>
                          <small>{c.mobile}{c.email ? ` · ${c.email}` : ''}</small>
                        </div>
                      </div>
                    </td>
                    <td className="hide-md">{[c.city, c.state].filter(Boolean).join(', ') || '—'}</td>
                    <td>
                      <div className="adm-chips">
                        {c.models.slice(0, 2).map((m) => <span key={m} className="adm-chip">{m}</span>)}
                        {c.models.length > 2 && <span className="adm-chip adm-chip--more">+{c.models.length - 2}</span>}
                      </div>
                    </td>
                    <td className="num"><strong>{c.enquiries.length}</strong></td>
                    <td className="hide-md">{fmtDate(c.last.createdAt)}</td>
                    <td><StatusBadge status={c.last.status} /></td>
                    <td className="actions">
                      <a className="adm-iconbtn" href={`tel:${c.mobile}`} aria-label={`Call ${c.name}`}><Icon name="phone" size={18} /></a>
                      <a className="adm-iconbtn" href={`https://wa.me/91${normalisePhone(c.mobile)}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${c.name}`}><Icon name="whatsapp" size={18} /></a>
                      <Link className="adm-iconbtn" to={`/admin/enquiries?q=${encodeURIComponent(normalisePhone(c.mobile) || c.email || c.name)}`} aria-label={`View enquiries from ${c.name}`}><Icon name="chevronRight" size={18} /></Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
