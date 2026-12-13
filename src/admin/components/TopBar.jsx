import { useLocation } from 'react-router-dom';
import { getAdminUser } from '../store/auth.js';
import { useLiveEnquiries } from '../store/helpers.js';
import { countNewEnquiries } from '../store/enquiryStore.js';

const titles = {
  '/admin': 'Dashboard',
  '/admin/enquiries': 'Enquiries',
  '/admin/customers': 'Customers',
  '/admin/products': 'Products',
  '/admin/reports': 'Reports',
  '/admin/settings': 'Settings',
};

export default function TopBar() {
  const { pathname } = useLocation();
  const title = titles[pathname] || 'Admin';
  const enquiries = useLiveEnquiries();
  const newCount = countNewEnquiries(enquiries);
  const user = getAdminUser();

  return (
    <header className="adm-topbar">
      <h1 className="adm-topbar__title">{title}</h1>
      <div className="adm-topbar__actions">
        {newCount > 0 && <span className="adm-pill adm-pill--new">{newCount} new</span>}
        <div className="adm-user">
          <span className="adm-user__avatar">RA</span>
          <div className="adm-user__meta">
            <strong>Rukmani Auto Admin</strong>
            <span>@{user}</span>
          </div>
        </div>
      </div>
    </header>
  );
}