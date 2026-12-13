/*
 * Admin login (front-end only).
 *
 * IMPORTANT: this is a simple gate for a localhost/demo setup. Anything in front-end code can be
 * read by visitors, so it is NOT real security. Before going live, move login and the enquiry
 * data to a backend (e.g. Node/Express, Firebase, Supabase) and check the password there.
 *
 * Change the credentials in a .env file at the project root:
 *   VITE_ADMIN_USERNAME=admin
 *   VITE_ADMIN_PASSWORD=your-strong-password
 */
const USERNAME = import.meta.env.VITE_ADMIN_USERNAME || 'admin';
const PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'Rukmani@2026';
/** Prefill on the login form (matches active credentials). */
export const LOGIN_PREFILL_USERNAME = USERNAME;
export const LOGIN_PREFILL_PASSWORD = PASSWORD;
export const DISPLAY_NAME = import.meta.env.VITE_ADMIN_NAME || 'Rukmani Auto Admin';
export const USING_DEFAULT_PASSWORD = !import.meta.env.VITE_ADMIN_PASSWORD;

const SESSION_KEY = 'rukmani.admin.session';
const LOCK_KEY = 'rukmani.admin.lock';
const SESSION_HOURS = 8;
const REMEMBER_DAYS = 7;
const MAX_ATTEMPTS = 5;
const LOCK_SECONDS = 60;

function readSession() {
  for (const store of [sessionStorage, localStorage]) {
    try {
      const s = JSON.parse(store.getItem(SESSION_KEY) || 'null');
      if (s && s.exp > Date.now()) return s;
      if (s) store.removeItem(SESSION_KEY);
    } catch {
      store.removeItem(SESSION_KEY);
    }
  }
  return null;
}

export const getSession = readSession;
export const isLoggedIn = () => Boolean(readSession());

function lockState() {
  try {
    return JSON.parse(localStorage.getItem(LOCK_KEY) || '{"fails":0,"until":0}');
  } catch {
    return { fails: 0, until: 0 };
  }
}

/** Seconds left on the lock after too many wrong passwords (0 = not locked). */
export function lockedFor() {
  const { until } = lockState();
  return Math.max(0, Math.ceil((until - Date.now()) / 1000));
}

export async function login(username, password, remember = false) {
  if (lockedFor() > 0) throw new Error(`Too many attempts. Try again in ${lockedFor()} seconds.`);
  await new Promise((r) => setTimeout(r, 350)); // small delay, like a real request
  if (username.trim().toLowerCase() !== USERNAME.toLowerCase() || password !== PASSWORD) {
    const s = lockState();
    const fails = s.fails + 1;
    const locked = fails >= MAX_ATTEMPTS;
    localStorage.setItem(LOCK_KEY, JSON.stringify({ fails: locked ? 0 : fails, until: locked ? Date.now() + LOCK_SECONDS * 1000 : 0 }));
    throw new Error(locked ? `Too many attempts. Try again in ${LOCK_SECONDS} seconds.` : `Wrong username or password. ${MAX_ATTEMPTS - fails} attempt(s) left.`);
  }
  localStorage.removeItem(LOCK_KEY);
  const session = {
    user: USERNAME,
    name: DISPLAY_NAME,
    at: Date.now(),
    exp: Date.now() + (remember ? REMEMBER_DAYS * 864e5 : SESSION_HOURS * 36e5),
  };
  (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(SESSION_KEY);
}
