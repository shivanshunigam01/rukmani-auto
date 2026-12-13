import { useEffect, useState, useCallback } from 'react';
import { listEnquiries, subscribe, STATUSES, statusLabel } from './enquiryStore.js';
import { familyName } from './products.js';

/** Live list of enquiries; re-reads when anything changes (this tab or another tab). */
export function useEnquiries() {
  const [state, setState] = useState({ list: [], loading: true });
  const reload = useCallback(() => {
    listEnquiries().then((list) => setState({ list, loading: false }));
  }, []);
  useEffect(() => {
    reload();
    return subscribe(reload);
  }, [reload]);
  return state;
}

/* ---------- dates ---------- */
const dtf = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
const tf = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit' });
export const fmtDate = (iso) => (iso ? dtf.format(new Date(iso)) : '—');
export const fmtDateTime = (iso) => (iso ? `${dtf.format(new Date(iso))}, ${tf.format(new Date(iso))}` : '—');
export const dayKey = (d) => {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
};
export const todayKey = () => dayKey(new Date());

export function timeAgo(iso) {
  const s = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hr ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d} day${d > 1 ? 's' : ''} ago`;
  return fmtDate(iso);
}

export const RANGES = [
  { id: '7d', label: 'Last 7 days', days: 7 },
  { id: '30d', label: 'Last 30 days', days: 30 },
  { id: '90d', label: 'Last 90 days', days: 90 },
  { id: 'all', label: 'All time', days: null },
];

/** Inclusive date filter. from/to are 'YYYY-MM-DD' strings or ''. */
export function inDateRange(iso, from, to) {
  const k = dayKey(iso);
  return (!from || k >= from) && (!to || k <= to);
}

export function rangeToDates(rangeId) {
  const r = RANGES.find((x) => x.id === rangeId);
  if (!r || !r.days) return { from: '', to: '' };
  const from = new Date();
  from.setDate(from.getDate() - (r.days - 1));
  return { from: dayKey(from), to: todayKey() };
}

/* ---------- aggregation ---------- */
export function countBy(list, keyFn, labelFn = (k) => k) {
  const map = new Map();
  for (const e of list) {
    const k = keyFn(e) || '—';
    map.set(k, (map.get(k) || 0) + 1);
  }
  return [...map.entries()]
    .map(([key, value]) => ({ key, label: labelFn(key), value }))
    .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
}

export const byProduct = (list) => countBy(list, (e) => e.product, familyName);
export const byStatus = (list) =>
  STATUSES.map((s) => ({ key: s.id, label: s.label, value: list.filter((e) => e.status === s.id).length }));

/** Daily counts for every day between from and to (inclusive). */
export function dailySeries(list, from, to) {
  const start = new Date(from);
  const end = new Date(to);
  const counts = countBy(list, (e) => dayKey(e.createdAt));
  const map = new Map(counts.map((c) => [c.key, c.value]));
  const out = [];
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const k = dayKey(d);
    out.push({ key: k, label: fmtDate(k), value: map.get(k) || 0 });
  }
  return out;
}

export const conversionRate = (list) => {
  const closed = list.filter((e) => e.status === 'converted').length;
  return list.length ? Math.round((closed / list.length) * 1000) / 10 : 0;
};

export const pct = (v, total) => (total ? `${Math.round((v / total) * 1000) / 10}%` : '0%');

/* ---------- export ---------- */
function csvCell(v) {
  const s = v == null ? '' : String(v);
  // Neutralise spreadsheet formulas typed into forms.
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

export function toCSV(rows, columns) {
  const head = columns.map((c) => csvCell(c.label)).join(',');
  const body = rows.map((r) => columns.map((c) => csvCell(typeof c.value === 'function' ? c.value(r) : r[c.value])).join(','));
  return [head, ...body].join('\r\n');
}

export function download(filename, content, type = 'text/csv;charset=utf-8') {
  const blob = new Blob([type.startsWith('text/csv') ? '﻿' + content : content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const ENQUIRY_COLUMNS = [
  { label: 'Ref', value: 'ref' },
  { label: 'Date', value: (e) => fmtDateTime(e.createdAt) },
  { label: 'Name', value: 'name' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'Email', value: 'email' },
  { label: 'City', value: 'city' },
  { label: 'State', value: 'state' },
  { label: 'Product', value: (e) => familyName(e.product) },
  { label: 'Model', value: 'model' },
  { label: 'Enquiry type', value: 'type' },
  { label: 'Source', value: 'source' },
  { label: 'Status', value: (e) => statusLabel(e.status) },
  { label: 'Follow-up', value: 'followUpAt' },
  { label: 'Details', value: (e) => Object.entries(e.details || {}).map(([k, v]) => `${k}: ${v}`).join(' | ') },
  { label: 'Message', value: 'message' },
  { label: 'Notes', value: (e) => (e.notes || []).map((n) => `[${fmtDate(n.at)}] ${n.text}`).join(' | ') },
];

export const initials = (name = '') =>
  name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() || '').join('') || '?';
