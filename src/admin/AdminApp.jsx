import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import adminCss from './styles/admin.css?inline';
import usePageStyles from '../hooks/usePageStyles.js';
import { isLoggedIn } from './store/auth.js';
import AdminLayout from './AdminLayout.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import EnquiriesPage from './pages/EnquiriesPage.jsx';
import CustomersPage from './pages/CustomersPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';

/*
 * Admin panel for Rukmani Auto. Mount it once in the app router:
 *   <Route path="/admin/*" element={<AdminApp />} />
 * Routes: /admin/login, /admin (dashboard), /admin/enquiries, /admin/customers,
 *         /admin/products, /admin/reports, /admin/settings
 */

function RequireAuth({ children }) {
  const location = useLocation();
  if (!isLoggedIn()) return <Navigate to="/admin/login" replace state={{ from: location.pathname + location.search }} />;
  return children;
}

export default function AdminApp() {
  usePageStyles(adminCss, {
    addBodyClasses: 'rukmani-admin',
    removeBodyClasses: 'home page page-id-2 elementor-page elementor-page-2 scroll-up scroll-down unscroll',
  });

  useEffect(() => {
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    return () => robots.remove();
  }, []);

  return (
    <Routes>
      <Route path="login" element={<LoginPage />} />
      <Route
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="enquiries" element={<EnquiriesPage />} />
        <Route path="customers" element={<CustomersPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
