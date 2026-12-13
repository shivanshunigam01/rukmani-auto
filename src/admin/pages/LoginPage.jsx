import { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import {
  login,
  isLoggedIn,
  lockedFor,
  USING_DEFAULT_PASSWORD,
  LOGIN_PREFILL_USERNAME,
  LOGIN_PREFILL_PASSWORD,
} from '../store/auth.js';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState(LOGIN_PREFILL_USERNAME);
  const [password, setPassword] = useState(LOGIN_PREFILL_PASSWORD);
  const [remember, setRemember] = useState(false);
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [lock, setLock] = useState(lockedFor());

  useEffect(() => {
    document.title = 'Sign in · Rukmani Auto Admin';
  }, []);

  useEffect(() => {
    if (!lock) return undefined;
    const t = setInterval(() => setLock(lockedFor()), 1000);
    return () => clearInterval(t);
  }, [lock]);

  if (isLoggedIn()) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password) {
      setError('Please enter your username and password.');
      return;
    }
    setBusy(true);
    try {
      await login(username, password, remember);
      navigate(location.state?.from || '/admin', { replace: true });
    } catch (err) {
      setError(err.message);
      setLock(lockedFor());
      setBusy(false);
    }
  };

  return (
    <div className="adm adm-login">
      <div className="adm-login__art" aria-hidden="true">
        <img src="/images/admin/admin-login-bg.webp" alt="" />
        <div className="adm-login__artcopy">
          <span className="adm-login__tag">Dealer Management</span>
          <h2>
            Every enquiry.
            <br />
            One place.
          </h2>
          <p>Track bookings, test drives and follow-ups from the Rukmani Auto website.</p>
        </div>
      </div>

      <div className="adm-login__panel">
        <form className="adm-login__form" onSubmit={submit} noValidate>
          <img className="adm-login__logo" src="/images/admin/rukmani-auto-logo.svg" alt="Rukmani Auto" width="200" height="44" />
          <h1>Sign in to Admin</h1>
          <p className="adm-login__sub">Authorised Force Motors Dealer · Bhawanipatna</p>

          {error && (
            <div className="adm-alert adm-alert--error" role="alert">
              {error}
            </div>
          )}

          <label className="adm-field">
            <span>Username</span>
            <div className="adm-inputicon">
              <Icon name="user" size={18} />
              <input className="adm-input" type="text" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="admin" autoFocus />
            </div>
          </label>

          <label className="adm-field">
            <span>Password</span>
            <div className="adm-inputicon">
              <Icon name="lock" size={18} />
              <input className="adm-input" type={show ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
              <button type="button" className="adm-inputicon__btn" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>
                <Icon name={show ? 'eyeOff' : 'eye'} size={18} />
              </button>
            </div>
          </label>

          <label className="adm-check">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            <span>Keep me signed in for 7 days</span>
          </label>

          <button type="submit" className="adm-btn adm-btn--primary adm-btn--block adm-btn--skew" disabled={busy || lock > 0}>
            <span>{lock > 0 ? `Locked · ${lock}s` : busy ? 'Signing in…' : 'Sign in'}</span>
          </button>

          {USING_DEFAULT_PASSWORD && (
            <p className="adm-login__hint">
              Local setup: default login is <code>admin</code> / <code>Rukmani@2026</code>. Change it in <code>.env</code> (see INSTALL.md).
            </p>
          )}
          <a className="adm-login__back" href="/">
            <Icon name="chevronLeft" size={16} /> Back to website
          </a>
        </form>
      </div>
    </div>
  );
}
