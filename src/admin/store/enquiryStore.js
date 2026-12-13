/*
 * Enquiry store.
 *
 * For now enquiries are saved in the browser's localStorage, so the website forms and the
 * admin panel share data on the SAME browser (e.g. your localhost). Every function returns a
 * Promise, so later you can swap the bodies for fetch() calls to a real backend
 * (e.g. POST /api/enquiries) without changing any component.
 */
import { productFamilyOf } from './products.js';

const KEY = 'rukmani.enquiries.v1';
const EVENT = 'rukmani:enquiries-changed';

export const STATUSES = [
  { id: 'new', label: 'New', tone: 'info' },
  { id: 'contacted', label: 'Contacted', tone: 'neutral' },
  { id: 'test_drive', label: 'Test Drive', tone: 'violet' },
  { id: 'negotiation', label: 'Negotiation', tone: 'warning' },
  { id: 'converted', label: 'Converted', tone: 'good' },
  { id: 'lost', label: 'Lost', tone: 'critical' },
];
export const statusLabel = (id) => STATUSES.find((s) => s.id === id)?.label ?? id;

export const ENQUIRY_TYPES = ['Vehicle booking', 'Sales enquiry', 'Test drive booking', 'Service booking', 'Service', 'Spare parts', 'Other vehicle assistance'];

/* ---------- low-level helpers ---------- */

function readAll() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function writeAll(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
  // Same-tab listeners (other tabs get the native "storage" event).
  window.dispatchEvent(new Event(EVENT));
}

const uid = () =>
  (window.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`);

function nextRef(list, date = new Date()) {
  const yy = String(date.getFullYear()).slice(2);
  const max = list.reduce((m, e) => {
    const n = Number(String(e.ref || '').split('-')[2]);
    return Number.isFinite(n) && n > m ? n : m;
  }, 0);
  return `RA-${yy}-${String(max + 1).padStart(4, '0')}`;
}

function cleanDetails(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    const val = typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v ?? '').trim();
    if (val) out[String(k).slice(0, 60)] = val.slice(0, 500);
  }
  return Object.keys(out).length ? out : null;
}

export const normalisePhone = (p = '') => String(p).replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');

/** Subscribe to changes from this tab and other tabs. Returns an unsubscribe function. */
export function subscribe(callback) {
  const onStorage = (e) => {
    if (!e.key || e.key === KEY) callback();
  };
  window.addEventListener(EVENT, callback);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener('storage', onStorage);
  };
}

/* ---------- public API ---------- */

export async function listEnquiries() {
  return readAll().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/**
 * Save a new enquiry from a website form.
 * Accepts the fields the forms collect: name, email, mobile, city, state, model, type, message,
 * source, page, consent (array or bool).
 */
export async function saveEnquiry(data) {
  const list = readAll();
  const now = new Date();
  const record = {
    id: uid(),
    ref: nextRef(list, now),
    createdAt: now.toISOString(),
    name: (data.name || '').trim(),
    email: (data.email || '').trim(),
    mobile: (data.mobile || '').trim(),
    city: (data.city || '').trim(),
    state: (data.state || '').trim(),
    // "Force Urbania" (contact form) and "Urbania" (Book Now) are the same model.
    model: (data.model || '').replace(/^force\s+/i, '').trim(),
    product: data.product || productFamilyOf(data.model),
    type: data.type || 'Vehicle booking',
    message: (data.message || '').trim(),
    source: data.source || 'Website',
    page: data.page || window.location.pathname,
    consent: Array.isArray(data.consent) ? data.consent.length > 0 : Boolean(data.consent),
    details: data.details && typeof data.details === 'object' ? cleanDetails(data.details) : null,
    status: 'new',
    followUpAt: '',
    notes: [],
    history: [{ at: now.toISOString(), status: 'new', by: 'Website' }],
    sample: Boolean(data.sample),
  };
  list.push(record);
  writeAll(list);
  return record;
}

export async function updateEnquiry(id, patch, by = 'Admin') {
  const list = readAll();
  const i = list.findIndex((e) => e.id === id);
  if (i < 0) throw new Error('Enquiry not found');
  const current = list[i];
  const next = { ...current, ...patch };
  if (patch.status && patch.status !== current.status) {
    next.history = [...(current.history || []), { at: new Date().toISOString(), status: patch.status, by }];
  }
  if (patch.model !== undefined) next.product = productFamilyOf(patch.model);
  list[i] = next;
  writeAll(list);
  return next;
}

export async function updateMany(ids, patch, by = 'Admin') {
  for (const id of ids) await updateEnquiry(id, patch, by);
}

export async function addNote(id, text, by = 'Admin') {
  const list = readAll();
  const e = list.find((x) => x.id === id);
  if (!e) throw new Error('Enquiry not found');
  e.notes = [...(e.notes || []), { id: uid(), at: new Date().toISOString(), text: text.trim(), by }];
  writeAll(list);
  return e;
}

export async function deleteEnquiries(ids) {
  const set = new Set(ids);
  writeAll(readAll().filter((e) => !set.has(e.id)));
}

export async function deleteAll() {
  writeAll([]);
}

export async function deleteSampleData() {
  writeAll(readAll().filter((e) => !e.sample));
}

/** Replace all data with a backup created by exportBackup(). */
export async function importBackup(json) {
  const parsed = typeof json === 'string' ? JSON.parse(json) : json;
  const list = Array.isArray(parsed) ? parsed : parsed?.enquiries;
  if (!Array.isArray(list)) throw new Error('This file is not a Rukmani Auto enquiries backup.');
  if (list.some((e) => !e.id || !e.createdAt)) throw new Error('Backup file is missing required fields.');
  writeAll(list);
  return list.length;
}

export function exportBackup(list) {
  return JSON.stringify({ app: 'rukmani-auto-admin', exportedAt: new Date().toISOString(), enquiries: list }, null, 2);
}

/* ---------- sample data (clearly flagged with sample: true) ---------- */

const SAMPLE = {
  first: ['Rakesh', 'Sanjay', 'Pradeep', 'Manoj', 'Sunil', 'Bikash', 'Deepak', 'Ashok', 'Prakash', 'Santosh', 'Ramesh', 'Subrat', 'Priya', 'Sasmita', 'Anita', 'Jyoti', 'Laxmi', 'Rajesh', 'Amit', 'Nirmal'],
  last: ['Sahu', 'Patel', 'Mishra', 'Behera', 'Nayak', 'Panda', 'Meher', 'Pradhan', 'Majhi', 'Rath', 'Agrawal', 'Bag', 'Dash', 'Mahapatra'],
  cities: ['Bhawanipatna', 'Bhawanipatna', 'Bhawanipatna', 'Kesinga', 'Kesinga', 'Dharamgarh', 'Junagarh', 'Narla', 'Lanjigarh', 'Titlagarh', 'Nuapada', 'Balangir', 'Rayagada'],
  models: [
    ['Traveller N Passenger', 9], ['Traveller N School Bus', 6], ['Traveller N Ambulance', 3], ['Traveller N Delivery Van', 3],
    ['Traveller N Passenger (CNG)', 2], ['Urbania', 5], ['Trax Passenger', 6], ['Trax Delivery Van', 2], ['Trax Ambulance', 1],
    ['Monobus Passenger Bus', 3], ['Monobus School Bus', 3], ['Gurkha', 2],
  ],
  types: [['Vehicle booking', 6], ['Sales enquiry', 5], ['Test drive booking', 4], ['Service', 3], ['Spare parts', 2]],
  sources: [['Book Now popup', 6], ['Contact page form', 4]],
  messages: ['Please share the on-road price and finance options.', 'Need it for school transport, 26 seats.', 'Want to book a test drive this weekend.', 'Looking for EMI options with low down payment.', 'Is the CNG variant available?', 'Need ambulance configuration details.', 'Please call after 5 pm.', ''],
};

function pickWeighted(rand, pairs) {
  const total = pairs.reduce((s, [, w]) => s + w, 0);
  let r = rand() * total;
  for (const [v, w] of pairs) if ((r -= w) <= 0) return v;
  return pairs[0][0];
}

export async function loadSampleData(count = 64) {
  let seed = 20261213;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const list = readAll();
  const now = Date.now();
  const made = [];
  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.pow(rand(), 1.4) * 75);
    const created = new Date(now - daysAgo * 864e5 - Math.floor(rand() * 10 * 36e5));
    const first = pick(SAMPLE.first);
    const last = pick(SAMPLE.last);
    const model = pickWeighted(rand, SAMPLE.models.map(([m, w]) => [m, w]));
    // Older enquiries are further along the pipeline.
    const stage = daysAgo < 3 ? pickWeighted(rand, [['new', 8], ['contacted', 2]])
      : daysAgo < 15 ? pickWeighted(rand, [['new', 2], ['contacted', 4], ['test_drive', 3], ['negotiation', 2], ['lost', 1]])
      : pickWeighted(rand, [['contacted', 2], ['test_drive', 1], ['negotiation', 2], ['converted', 4], ['lost', 3]]);
    const order = ['new', 'contacted', 'test_drive', 'negotiation', 'converted'];
    const path = stage === 'lost' ? ['new', 'contacted', 'lost'] : order.slice(0, order.indexOf(stage) + 1);
    const history = path.map((s, k) => ({ at: new Date(created.getTime() + k * 2.2 * 864e5).toISOString(), status: s, by: k ? 'Admin' : 'Website' }));
    made.push({
      id: uid(),
      ref: '',
      createdAt: created.toISOString(),
      name: `${first} ${last}`,
      email: `${first}.${last}${Math.floor(rand() * 90 + 10)}@example.com`.toLowerCase(),
      mobile: `9${Math.floor(rand() * 1e9).toString().padStart(9, '0')}`,
      city: pick(SAMPLE.cities),
      state: 'Odisha',
      model,
      product: productFamilyOf(model),
      type: pickWeighted(rand, SAMPLE.types),
      message: pick(SAMPLE.messages),
      source: pickWeighted(rand, SAMPLE.sources),
      page: '/',
      consent: true,
      status: stage,
      followUpAt: ['contacted', 'test_drive', 'negotiation'].includes(stage)
        ? new Date(now + Math.floor(rand() * 9 - 2) * 864e5).toISOString().slice(0, 10) : '',
      notes: [],
      history,
      sample: true,
    });
  }
  const all = [...list, ...made].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  // Give sample rows refs after the real ones so real refs never change.
  let n = all.reduce((m, e) => Math.max(m, Number(String(e.ref || '').split('-')[2]) || 0), 0);
  for (const e of all) if (!e.ref) e.ref = `RA-${e.createdAt.slice(2, 4)}-${String(++n).padStart(4, '0')}`;
  writeAll(all);
  return made.length;
}
