import { useEffect } from 'react';
import Icon from './Icons.jsx';
import { STATUSES } from '../store/enquiryStore.js';

export function StatusBadge({ status }) {
  const s = STATUSES.find((x) => x.id === status) || { label: status, tone: 'neutral' };
  return (
    <span className={`adm-badge adm-badge--${s.tone}`}>
      <i aria-hidden="true" />
      {s.label}
    </span>
  );
}

export function StatTile({ label, value, hint, icon, trend }) {
  return (
    <div className="adm-stat">
      <div className="adm-stat__top">
        <span className="adm-stat__label">{label}</span>
        {icon && (
          <span className="adm-stat__icon">
            <Icon name={icon} size={18} />
          </span>
        )}
      </div>
      <div className="adm-stat__value">{value}</div>
      {(hint || trend) && (
        <div className="adm-stat__hint">
          {trend && (
            <span className={`adm-delta adm-delta--${trend.dir}`}>
              <Icon name={trend.dir === 'up' ? 'arrowUp' : trend.dir === 'down' ? 'arrowDown' : 'chevronRight'} size={13} />
              {trend.text}
            </span>
          )}
          {hint}
        </div>
      )}
    </div>
  );
}

export function EmptyState({ title, text, children }) {
  return (
    <div className="adm-empty">
      <svg viewBox="0 0 160 110" aria-hidden="true">
        <rect x="18" y="26" width="124" height="70" rx="8" fill="#eef3f9" />
        <path d="M18 60h36l8 14h36l8-14h36" fill="none" stroke="#9dc8f7" strokeWidth="3" />
        <path d="M44 26l12-16h48l12 16" fill="none" stroke="#9dc8f7" strokeWidth="3" />
        <rect x="58" y="36" width="44" height="6" rx="3" fill="#cce3fd" />
        <rect x="64" y="47" width="32" height="6" rx="3" fill="#cce3fd" />
      </svg>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {children}
    </div>
  );
}

export function ConfirmDialog({ open, title, text, confirmLabel = 'Confirm', danger, onConfirm, onCancel }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);
  if (!open) return null;
  return (
    <div className="adm-modal" role="dialog" aria-modal="true" aria-labelledby="adm-confirm-title" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="adm-modal__box">
        <h3 id="adm-confirm-title">{title}</h3>
        <p>{text}</p>
        <div className="adm-modal__actions">
          <button type="button" className="adm-btn adm-btn--ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className={`adm-btn ${danger ? 'adm-btn--danger' : 'adm-btn--primary'}`} onClick={onConfirm} autoFocus>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Toast({ message, onDone }) {
  useEffect(() => {
    if (!message) return undefined;
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [message, onDone]);
  if (!message) return null;
  return (
    <div className="adm-toast" role="status">
      <Icon name="check" size={18} />
      {message}
    </div>
  );
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="adm-pagehead">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children && <div className="adm-pagehead__actions">{children}</div>}
    </div>
  );
}
