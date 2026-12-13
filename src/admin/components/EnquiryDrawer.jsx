import { useState } from 'react';
import { ENQUIRY_STATUSES } from '../store/enquiryStore.js';
import { addEnquiryNote, deleteEnquiry, updateEnquiry } from '../store/enquiryStore.js';
import { formatDateTime, initials } from '../store/helpers.js';
import { dealership } from '../../config/dealership.js';

export default function EnquiryDrawer({ enquiry, onClose, onUpdated }) {
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState('');

  if (!enquiry) return null;

  const phoneDigits = (enquiry.mobile || '').replace(/\D/g, '');
  const wa = dealership.social?.whatsapp || '#';
  const tel = phoneDigits ? `tel:+91${phoneDigits.replace(/^91/, '')}` : '#';
  const mail = enquiry.email ? `mailto:${enquiry.email}` : '#';

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const setStatus = async (status) => {
    setBusy(true);
    await updateEnquiry(enquiry.id, { status });
    onUpdated();
    setBusy(false);
  };

  const setFollowUp = async (followUpDate) => {
    await updateEnquiry(enquiry.id, { followUpDate: followUpDate || null });
    onUpdated();
  };

  const submitNote = async () => {
    if (!note.trim()) return;
    setBusy(true);
    await addEnquiryNote(enquiry.id, note);
    setNote('');
    onUpdated();
    showToast('Note added');
    setBusy(false);
  };

  const remove = async () => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    await deleteEnquiry(enquiry.id);
    onClose();
    onUpdated();
  };

  return (
    <>
      <button type="button" className="adm-drawer-backdrop" aria-label="Close details" onClick={onClose} />
      <aside className="adm-drawer">
        <div className="adm-drawer__head">
          <span className="adm-avatar">{initials(enquiry.name)}</span>
          <div>
            <h2>{enquiry.name}</h2>
            <p className="adm-muted">
              {enquiry.ref} · {formatDateTime(enquiry.createdAt)}
            </p>
          </div>
          <button type="button" className="adm-drawer__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <motionActions tel={tel} wa={wa} mail={mail} phoneDigits={phoneDigits} email={enquiry.email} />

        <div className="adm-drawer__grid">
          <label>
            Status
            <select value={enquiry.status} disabled={busy} onChange={(e) => setStatus(e.target.value)}>
              {ENQUIRY_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label>
            Follow-up date
            <input
              type="date"
              value={enquiry.followUpDate || ''}
              onChange={(e) => setFollowUp(e.target.value)}
            />
          </label>
        </div>

        <dl className="adm-dl">
          <div>
            <dt>Mobile</dt>
            <dd>{enquiry.mobile}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{enquiry.email}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>
              {[enquiry.city, enquiry.state].filter(Boolean).join(', ') || '—'}
            </dd>
          </div>
          <div>
            <dt>Product</dt>
            <dd>{enquiry.product}</dd>
          </div>
          <div>
            <dt>Model</dt>
            <dd>{enquiry.model}</dd>
          </div>
          <div>
            <dt>Enquiry type</dt>
            <dd>{enquiry.type}</dd>
          </div>
          <div>
            <dt>Source</dt>
            <dd>
              {enquiry.source}
              {enquiry.sourcePath ? ` (${enquiry.sourcePath})` : ''}
            </dd>
          </div>
          <div>
            <dt>Contact consent</dt>
            <dd>{enquiry.consent?.length ? 'Yes' : '—'}</dd>
          </div>
        </dl>

        {enquiry.message && (
          <motionMessageBlock message={enquiry.message} />
        )}

        <div className="adm-notes">
          <label>
            Add a note
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="Called. Customer wants…" />
          </label>
          <button type="button" className="adm-btn adm-btn--primary" disabled={busy} onClick={submitNote}>
            + Add note
          </button>
          <ul>
            {(enquiry.notes || []).map((n) => (
              <li key={n.at}>
                <time>{formatDateTime(n.at)}</time>
                <p>{n.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <button type="button" className="adm-btn adm-btn--danger adm-btn--outline" onClick={remove}>
          Delete enquiry
        </button>

        {toast && <div className="adm-toast">{toast}</div>}
      </aside>
    </>
  );
}

function MotionActions({ tel, wa, mail, phoneDigits, email }) {
  return (
    <div className="adm-drawer__actions">
      <a className="adm-btn adm-btn--outline" href={tel}>
        Call
      </a>
      <a className="adm-btn adm-btn--outline adm-btn--wa" href={phoneDigits ? `${wa}${phoneDigits}` : wa} target="_blank" rel="noreferrer">
        WhatsApp
      </a>
      <a className="adm-btn adm-btn--outline" href={email ? mail : '#'}>
        Email
      </a>
    </div>
  );
}

function motionMessageBlock({ message }) {
  return (
    <div className="adm-message">
      <h3>Customer message</h3>
      <p>{message}</p>
    </div>
  );
}