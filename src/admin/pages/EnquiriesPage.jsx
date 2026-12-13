import { useEffect, useMemo, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import { StatusBadge, EmptyState, ConfirmDialog, Toast, PageHeader } from '../components/UI.jsx';
import {
  STATUSES, ENQUIRY_TYPES, updateEnquiry, updateMany, addNote, deleteEnquiries, statusLabel, normalisePhone,
} from '../store/enquiryStore.js';
import { productFamilies, familyName } from '../store/products.js';
import {
  useEnquiries, fmtDate, fmtDateTime, timeAgo, inDateRange, rangeToDates, RANGES, toCSV, download, ENQUIRY_COLUMNS, initials, todayKey,
} from '../store/helpers.js';

const PAGE_SIZE = 15;

function EnquiryDrawer({ enquiry, onClose, onToast, onDelete }) {
  const [note, setNote] = useState('');
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  if (!enquiry) return null;
  const e = enquiry;
  const phone = normalisePhone(e.mobile);
  const waText = encodeURIComponent(`Hello ${e.name}, thank you for your enquiry about ${e.model || 'Force Motors vehicles'} at Rukmani Auto, Bhawanipatna.`);

  const set = async (patch, msg) => {
    await updateEnquiry(e.id, patch);
    if (msg) onToast(msg);
  };

  const saveNote = async (ev) => {
    ev.preventDefault();
    if (!note.trim()) return;
    await addNote(e.id, note);
    setNote('');
    onToast('Note added');
  };

  const timeline = [
    ...(e.history || []).map((h) => ({ at: h.at, kind: 'status', text: `Status: ${statusLabel(h.status)}`, by: h.by })),
    ...(e.notes || []).map((n) => ({ at: n.at, kind: 'note', text: n.text, by: n.by })),
  ].sort((a, b) => b.at.localeCompare(a.at));

  return (
    <div className="adm-drawer" role="dialog" aria-modal="true" aria-labelledby="adm-drawer-title" onMouseDown={(ev) => ev.target === ev.currentTarget && onClose()}>
      <div className="adm-drawer__panel">
        <header className="adm-drawer__head">
          <div className="adm-drawer__who">
            <span className="adm-avatar">{initials(e.name)}</span>
            <div>
              <h2 id="adm-drawer-title">{e.name || 'Unknown customer'}</h2>
              <p>
                {e.ref} · {fmtDateTime(e.createdAt)}
                {e.sample && <em className="adm-tag">Sample</em>}
              </p>
            </div>
          </div>
          <button type="button" className="adm-iconbtn" onClick={onClose} aria-label="Close">
            <Icon name="close" />
          </button>
        </header>

        <div className="adm-drawer__body">
          <div className="adm-quick">
            <a className="adm-btn adm-btn--ghost" href={`tel:${e.mobile}`}>
              <Icon name="phone" size={18} /> Call
            </a>
            <a className="adm-btn adm-btn--wa" href={`https://wa.me/91${phone}?text=${waText}`} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp
            </a>
            {e.email && (
              <a className="adm-btn adm-btn--ghost" href={`mailto:${e.email}?subject=${encodeURIComponent(`Your enquiry ${e.ref} - Rukmani Auto`)}`}>
                <Icon name="mail" size={18} /> Email
              </a>
            )}
          </div>

          <div className="adm-formgrid">
            <label className="adm-field">
              <span>Status</span>
              <select className="adm-input" value={e.status} onChange={(ev) => set({ status: ev.target.value }, `Status changed to ${statusLabel(ev.target.value)}`)}>
                {STATUSES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="adm-field">
              <span>Follow-up date</span>
              <input className="adm-input" type="date" value={e.followUpAt || ''} onChange={(ev) => set({ followUpAt: ev.target.value }, 'Follow-up date saved')} />
            </label>
          </div>

          <dl className="adm-details">
            <div><dt>Mobile</dt><dd>{e.mobile || '—'}</dd></div>
            <div><dt>Email</dt><dd>{e.email || '—'}</dd></div>
            <div><dt>Location</dt><dd>{[e.city, e.state].filter(Boolean).join(', ') || '—'}</dd></div>
            <div><dt>Product</dt><dd>{familyName(e.product)}</dd></div>
            <div><dt>Model</dt><dd>{e.model || '—'}</dd></div>
            <div><dt>Enquiry type</dt><dd>{e.type}</dd></div>
            <div><dt>Source</dt><dd>{e.source}{e.page ? ` (${e.page})` : ''}</dd></div>
            <div><dt>Contact consent</dt><dd>{e.consent ? 'Yes' : 'Not given'}</dd></div>
            {Object.entries(e.details || {}).map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
            <div className="adm-details__full"><dt>Customer message</dt><dd>{e.message || <span className="adm-muted">No message</span>}</dd></div>
          </dl>

          <form className="adm-noteform" onSubmit={saveNote}>
            <label className="adm-field">
              <span>Add a note</span>
              <textarea className="adm-input" rows="3" value={note} onChange={(ev) => setNote(ev.target.value)} placeholder="e.g. Called customer, interested in 26-seater, wants quote with finance" />
            </label>
            <button type="submit" className="adm-btn adm-btn--primary" disabled={!note.trim()}>
              <Icon name="plus" size={18} /> Add note
            </button>
          </form>

          <h4 className="adm-subhead">Activity</h4>
          <ol className="adm-timeline">
            {timeline.map((t, i) => (
              <li key={i} className={`is-${t.kind}`}>
                <span className="adm-timeline__dot" />
                <div>
                  <p>{t.text}</p>
                  <small>
                    {fmtDateTime(t.at)} · {t.by}
                  </small>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <footer className="adm-drawer__foot">
          <button type="button" className="adm-btn adm-btn--dangerghost" onClick={() => onDelete([e.id])}>
            <Icon name="trash" size={18} /> Delete enquiry
          </button>
        </footer>
      </div>
    </div>
  );
}

export default function EnquiriesPage() {
  const { list, loading } = useEnquiries();
  const [params, setParams] = useSearchParams();
  const [selected, setSelected] = useState(new Set());
  const [page, setPage] = useState(1);
  const [confirm, setConfirm] = useState(null);
  const [toast, setToast] = useState('');

  const q = params.get('q') || '';
  const status = params.get('status') || '';
  const product = params.get('product') || '';
  const type = params.get('type') || '';
  const source = params.get('source') || '';
  const range = params.get('range') || 'all';
  const openId = params.get('open');

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
    setPage(1);
  };

  const sources = useMemo(() => [...new Set(list.map((e) => e.source))].sort(), [list]);

  const filtered = useMemo(() => {
    const { from, to } = rangeToDates(range);
    const needle = q.trim().toLowerCase();
    const digits = needle.replace(/\D/g, '');
    return list.filter(
      (e) =>
        (!status || e.status === status) &&
        (!product || e.product === product) &&
        (!type || e.type === type) &&
        (!source || e.source === source) &&
        inDateRange(e.createdAt, from, to) &&
        (!needle ||
          [e.name, e.email, e.city, e.model, e.ref, e.message].some((v) => (v || '').toLowerCase().includes(needle)) ||
          (digits.length >= 3 && normalisePhone(e.mobile).includes(digits))),
    );
  }, [list, q, status, product, type, source, range]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const open = list.find((e) => e.id === openId);
  const filtersOn = q || status || product || type || source || range !== 'all';

  // Drop selections that no longer exist.
  useEffect(() => {
    setSelected((s) => new Set([...s].filter((id) => list.some((e) => e.id === id))));
  }, [list]);

  const toggle = (id) =>
    setSelected((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  const allOnPage = rows.length > 0 && rows.every((r) => selected.has(r.id));
  const toggleAll = () =>
    setSelected((s) => {
      const n = new Set(s);
      rows.forEach((r) => (allOnPage ? n.delete(r.id) : n.add(r.id)));
      return n;
    });

  const exportCsv = () => {
    const chosen = selected.size ? filtered.filter((e) => selected.has(e.id)) : filtered;
    download(`rukmani-enquiries-${todayKey()}.csv`, toCSV(chosen, ENQUIRY_COLUMNS));
    setToast(`Exported ${chosen.length} enquiries`);
  };

  const askDelete = useCallback((ids) => {
    setConfirm({
      ids,
      title: ids.length > 1 ? `Delete ${ids.length} enquiries?` : 'Delete this enquiry?',
    });
  }, []);

  const doDelete = async () => {
    await deleteEnquiries(confirm.ids);
    setToast(`${confirm.ids.length} enquir${confirm.ids.length > 1 ? 'ies' : 'y'} deleted`);
    if (confirm.ids.includes(openId)) setParam('open', '');
    setSelected(new Set());
    setConfirm(null);
  };

  const bulkStatus = async (value) => {
    if (!value) return;
    await updateMany([...selected], { status: value });
    setToast(`${selected.size} marked as ${statusLabel(value)}`);
    setSelected(new Set());
  };

  if (loading) return null;

  return (
    <>
      <PageHeader title="Enquiries" subtitle={`${filtered.length} of ${list.length} enquiries`}>
        <button type="button" className="adm-btn adm-btn--ghost" onClick={exportCsv} disabled={!filtered.length}>
          <Icon name="download" size={18} /> Export CSV{selected.size ? ` (${selected.size})` : ''}
        </button>
      </PageHeader>

      <section className="adm-card adm-card--flush">
        <div className="adm-filters">
          <div className="adm-search">
            <Icon name="search" size={18} />
            <input className="adm-input" type="search" placeholder="Search name, mobile, email, city, model, ref…" value={q} onChange={(e) => setParam('q', e.target.value)} aria-label="Search enquiries" />
          </div>
          <select className="adm-input" value={status} onChange={(e) => setParam('status', e.target.value)} aria-label="Filter by status">
            <option value="">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
          <select className="adm-input" value={product} onChange={(e) => setParam('product', e.target.value)} aria-label="Filter by product">
            <option value="">All products</option>
            {productFamilies.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
            <option value="other">Other / Not sure</option>
          </select>
          <select className="adm-input" value={type} onChange={(e) => setParam('type', e.target.value)} aria-label="Filter by enquiry type">
            <option value="">All types</option>
            {ENQUIRY_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <select className="adm-input" value={source} onChange={(e) => setParam('source', e.target.value)} aria-label="Filter by source">
            <option value="">All sources</option>
            {sources.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <select className="adm-input" value={range} onChange={(e) => setParam('range', e.target.value === 'all' ? '' : e.target.value)} aria-label="Date range">
            {RANGES.map((r) => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
          {filtersOn && (
            <button type="button" className="adm-btn adm-btn--text" onClick={() => { setParams({}, { replace: true }); setPage(1); }}>
              Clear filters
            </button>
          )}
        </div>

        {selected.size > 0 && (
          <div className="adm-bulk">
            <strong>{selected.size} selected</strong>
            <select className="adm-input" defaultValue="" onChange={(e) => { bulkStatus(e.target.value); e.target.value = ''; }} aria-label="Change status of selected">
              <option value="" disabled>Change status…</option>
              {STATUSES.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
            <button type="button" className="adm-btn adm-btn--dangerghost" onClick={() => askDelete([...selected])}>
              <Icon name="trash" size={18} /> Delete
            </button>
            <button type="button" className="adm-btn adm-btn--text" onClick={() => setSelected(new Set())}>
              Clear selection
            </button>
          </div>
        )}

        {!list.length ? (
          <EmptyState title="No enquiries yet" text="Website form submissions will appear here automatically." />
        ) : !filtered.length ? (
          <EmptyState title="No matching enquiries" text="Try a different search or clear the filters." />
        ) : (
          <>
            <div className="adm-tablewrap">
              <table className="adm-tbl adm-tbl--rows">
                <thead>
                  <tr>
                    <th className="chk">
                      <input type="checkbox" checked={allOnPage} onChange={toggleAll} aria-label="Select all on this page" />
                    </th>
                    <th>Customer</th>
                    <th>Vehicle</th>
                    <th className="hide-md">Type</th>
                    <th className="hide-lg">Location</th>
                    <th className="hide-lg">Source</th>
                    <th>Received</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((e) => (
                    <tr key={e.id} className={selected.has(e.id) ? 'is-selected' : ''} onClick={() => setParam('open', e.id)}>
                      <td className="chk" onClick={(ev) => ev.stopPropagation()}>
                        <input type="checkbox" checked={selected.has(e.id)} onChange={() => toggle(e.id)} aria-label={`Select ${e.name}`} />
                      </td>
                      <td>
                        <div className="adm-cust">
                          <span className="adm-avatar adm-avatar--sm">{initials(e.name)}</span>
                          <div>
                            <button type="button" className="adm-rowlink" onClick={(ev) => { ev.stopPropagation(); setParam('open', e.id); }}>
                              {e.name || 'Unknown'}
                            </button>
                            <small>{e.mobile} · {e.ref}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <strong className="adm-cell-strong">{e.model || '—'}</strong>
                        <small>{familyName(e.product)}</small>
                      </td>
                      <td className="hide-md">{e.type}</td>
                      <td className="hide-lg">{e.city || '—'}</td>
                      <td className="hide-lg">{e.source}</td>
                      <td>
                        <span title={fmtDateTime(e.createdAt)}>{fmtDate(e.createdAt)}</span>
                        <small>{timeAgo(e.createdAt)}</small>
                      </td>
                      <td><StatusBadge status={e.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="adm-pager">
              <span>
                Showing {(current - 1) * PAGE_SIZE + 1}–{Math.min(current * PAGE_SIZE, filtered.length)} of {filtered.length}
              </span>
              <div>
                <button type="button" className="adm-iconbtn" disabled={current <= 1} onClick={() => setPage(current - 1)} aria-label="Previous page">
                  <Icon name="chevronLeft" size={18} />
                </button>
                <span className="adm-pager__num">{current} / {pages}</span>
                <button type="button" className="adm-iconbtn" disabled={current >= pages} onClick={() => setPage(current + 1)} aria-label="Next page">
                  <Icon name="chevronRight" size={18} />
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      <EnquiryDrawer enquiry={open} onClose={() => setParam('open', '')} onToast={setToast} onDelete={askDelete} />
      <ConfirmDialog
        open={Boolean(confirm)}
        title={confirm?.title}
        text="This permanently removes the enquiry and its notes. Export a CSV first if you need a copy."
        confirmLabel="Delete"
        danger
        onConfirm={doDelete}
        onCancel={() => setConfirm(null)}
      />
      <Toast message={toast} onDone={() => setToast('')} />
    </>
  );
}
