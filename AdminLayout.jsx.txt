import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Icon from './components/Icons.jsx';
import { getSession, logout } from './store/auth.js';
import { useEnquiries, initials } from './store/helpers.js';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: 'dashboard', end: true },
  { to: '/admin/enquiries', label: 'Enquiries', icon: 'inbox', badge: true },
  { to: '/admin/customers', label: 'Customers', icon: 'users' },
  { to: '/admin/products', label: 'Products', icon: 'truck' },
  { to: '/admin/reports', label: 'Reports', icon: 'chart' },
  { to: '/admin/settings', label: 'Settings', icon: 'settings' },
];

const TITLES = {
  '/admin': 'Dashboard',
  '/admin/enquiries': 'Enquiries',
  '/admin/customers': 'Customers',
  '/admin/products': 'Products',
  '/admin/reports': 'Reports',
  '/admin/settings': 'Settings',
};

export default function AdminLayout() {
  const { list } = useEnquiries();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  const session = getSession();
  const newCount = list.filter((e) => e.status === 'new').length;

  useEffect(() => {
    setNavOpen(false);
    document.title = `${TITLES[pathname.replace(/\/$/, '')] || 'Admin'} · Rukmani Auto Admin`;
  }, [pathname]);

  // Session expired while the panel was open.
  useEffect(() => {
    const t = setInterval(() => {
      if (!getSession()) navigate('/admin/login', { replace: true });
    }, 30000);
    return () => clearInterval(t);
  }, [navigate]);

  const signOut = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className={`adm adm-shell${navOpen ? ' nav-open' : ''}`}>
      <aside className="adm-side" aria-label="Admin navigation">
        <div className="adm-side__brand">
          <img src="/images/admin/rukmani-auto-logo-white.svg" alt="Rukmani Auto" width="182" height="40" />
          <button type="button" className="adm-iconbtn adm-side__close" onClick={() => setNavOpen(false)} aria-label="Close menu">
            <Icon name="close" />
          </button>
        </div>
        <nav className="adm-side__nav">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `adm-side__link${isActive ? ' is-active' : ''}`}>
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {item.badge && newCount > 0 && <em className="adm-side__badge">{newCount}</em>}
            </NavLink>
          ))}
        </nav>
        <div className="adm-side__foot">
          <a href="/" className="adm-side__link" target="_blank" rel="noopener noreferrer">
            <Icon name="external" />
            <span>View website</span>
          </a>
          <button type="button" className="adm-side__link" onClick={signOut}>
            <Icon name="logout" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>
      <div className="adm-scrim" onClick={() => setNavOpen(false)} aria-hidden="true" />

      <div className="adm-main">
        <header className="adm-top">
          <button type="button" className="adm-iconbtn adm-top__menu" onClick={() => setNavOpen(true)} aria-label="Open menu">
            <Icon name="menu" />
          </button>
          <div className="adm-top__title">{TITLES[pathname.replace(/\/$/, '')] || 'Admin'}</div>
          <div className="adm-top__right">
            {newCount > 0 && (
              <NavLink to="/admin/enquiries?status=new" className="adm-top__new">
                <Icon name="inbox" size={18} />
                <span>{newCount} new</span>
              </NavLink>
            )}
            <div className="adm-top__user">
              <span className="adm-avatar">{initials(session?.name)}</span>
              <div>
                <strong>{session?.name}</strong>
                <small>@{session?.user}</small>
              </div>
            </div>
          </div>
        </header>
        <main className="adm-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
