import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import { PageHeader } from '../components/UI.jsx';
import { BarList } from '../components/Charts.jsx';
import { productFamilies } from '../store/products.js';
import { useEnquiries, countBy, conversionRate, pct } from '../store/helpers.js';

export default function ProductsPage() {
  const { list, loading } = useEnquiries();
  const [openId, setOpenId] = useState(null);

  const stats = useMemo(() => {
    const out = {};
    for (const f of [...productFamilies, { id: 'other' }]) {
      const rows = list.filter((e) => e.product === f.id);
      out[f.id] = {
        total: rows.length,
        open: rows.filter((e) => !['converted', 'lost'].includes(e.status)).length,
        converted: rows.filter((e) => e.status === 'converted').length,
        rate: conversionRate(rows),
        models: countBy(rows, (e) => e.model || 'Model not specified'),
      };
    }
    return out;
  }, [list]);

  if (loading) return null;
  const ranked = [...productFamilies].sort((a, b) => stats[b.id].total - stats[a.id].total);
  const leader = ranked[0];

  return (
    <>
      <PageHeader
        title="Products"
        subtitle={`${productFamilies.length} Force Motors ranges · ${productFamilies.reduce((n, f) => n + f.modelCount, 0)} catalogue models`}
      />

      <div className="adm-products">
        {ranked.map((f) => {
          const s = stats[f.id];
          const isOpen = openId === f.id;
          return (
            <article key={f.id} className={`adm-product${isOpen ? ' is-open' : ''}`}>
              <div className="adm-product__media">
                {f.image && <img src={f.image} alt={f.name} loading="lazy" />}
                {leader && f.id === leader.id && s.total > 0 && <span className="adm-product__flag">Most enquired</span>}
              </div>
              <div className="adm-product__body">
                <h3>{f.name}</h3>
                <p>{f.description}</p>
                <dl className="adm-product__stats">
                  <div><dt>Enquiries</dt><dd>{s.total}</dd></div>
                  <div><dt>Open</dt><dd>{s.open}</dd></div>
                  <div><dt>Converted</dt><dd>{s.converted}</dd></div>
                  <div><dt>Conv. rate</dt><dd>{s.rate}%</dd></div>
                </dl>
                <div className="adm-product__actions">
                  <Link to={`/admin/enquiries?product=${f.id}`} className="adm-btn adm-btn--ghost adm-btn--sm">
                    View enquiries
                  </Link>
                  <button type="button" className="adm-btn adm-btn--text adm-btn--sm" onClick={() => setOpenId(isOpen ? null : f.id)} aria-expanded={isOpen}>
                    {isOpen ? 'Hide details' : 'Models & demand'} <Icon name={isOpen ? 'arrowUp' : 'arrowDown'} size={14} />
                  </button>
                </div>
              </div>
              {isOpen && (
                <div className="adm-product__more">
                  <div>
                    <h4 className="adm-subhead">Requested models</h4>
                    {s.models.length ? <BarList rows={s.models} /> : <p className="adm-chart-empty">No enquiries for this range yet.</p>}
                  </div>
                  <div>
                    <h4 className="adm-subhead">Catalogue ({f.modelCount || 'single model'})</h4>
                    {f.groups.length ? (
                      f.groups.map((g) => (
                        <div key={g.title} className="adm-catalogue">
                          <strong>{g.title}</strong>
                          <ul>
                            {g.models.map((m) => (
                              <li key={m.name}>
                                {m.image && <img src={m.image} alt="" loading="lazy" />}
                                <span>{m.name}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))
                    ) : (
                      <p className="adm-muted">{f.name} is offered as a single model range.</p>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {stats.other.total > 0 && (
        <p className="adm-muted adm-note">
          {stats.other.total} enquir{stats.other.total > 1 ? 'ies' : 'y'} ({pct(stats.other.total, list.length)}) did not name a specific vehicle.{' '}
          <Link to="/admin/enquiries?product=other" className="adm-link">View them</Link>
        </p>
      )}
    </>
  );
}
