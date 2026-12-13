import { NavLink } from 'react-router-dom';
import { signOut } from '../store/auth.js';
import { useLiveEnquiries } from '../store/helpers.js';
import { countNewEnquiries } from '../store/enquiryStore.js';

const links = [
  { to: '/admin', end: true, label: 'Dashboard', icon: '▦' },
  { to: '/admin/enquiries', label: 'Enquiries', icon: '✉', badge: true },
  { to: '/admin/customers', label: 'Customers', icon: '👥' },
  { to: '/admin/products', label: 'Products', icon: '🚐' },
  { to: '/admin/reports', label: 'Reports', icon: '📊' },
  { to: '/admin/settings', label: 'Settings', icon: '⚙' },
];

export default function Sidebar() {
  const enquiries = useLiveEnquiries();
  const newCount = countNewEnquiries(enquiries);

  return (
    <aside className="adm-sidebar">
      <MotionLogo />
      <nav className="adm-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => `adm-nav__link${isActive ? ' is-active' : ''}`}
          >
            <span className="adm-nav__icon" aria-hidden>
              {link.icon}
            </span>
            <span>{link.label}</span>
            {link.badge && newCount > 0 && <span className="adm-nav__badge">{newCount}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="adm-sidebar__foot">
        <a href="/" className="adm-nav__link adm-nav__link--muted">
          View website
        </a>
        <button
          type="button"
          className="adm-nav__link adm-nav__link--muted adm-nav__btn"
          onClick={() => {
            signOut();
            window.location.href = '/admin/login';
          }}
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}

function MotionLogo() {
  return (
    <div className="adm-brand">
      <img src="/images/admin/rukmani-auto-mark.svg" alt="" width={36} height={36} />
      <div>
        <strong>RUKMANI</strong>
        <span>AUTO</span>
      </div>
    </div>
  );
}