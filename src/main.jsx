import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import 'aos/dist/aos.css';
import './styles/site.css';
import './styles/overrides.css';
import SiteLayout from './layouts/SiteLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import VehiclesPage from './pages/VehiclesPage.jsx';
import VehicleDetailPage from './pages/VehicleDetailPage.jsx';
import TravellerPage from './pages/TravellerPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import EnquiryPage from './pages/EnquiryPage.jsx';
import TestDrivePage from './pages/TestDrivePage.jsx';
import ServicePage from './pages/ServicePage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import TermsPage from './pages/TermsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import RouteEffects from './components/RouteEffects.jsx';
import useInternalLinkNavigation from './hooks/useInternalLinkNavigation.js';

const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

function RouterShell() {
  useInternalLinkNavigation();

  return (
    <>
      <RouteEffects />
      <Routes>
        {/* Full-page layout (custom banner / category styles) */}
        <Route path="/vehicles/traveller" element={<TravellerPage />} />
        <Route path="/vehicles" element={<VehiclesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        <Route
          path="/admin/*"
          element={
            <Suspense fallback={null}>
              <AdminApp />
            </Suspense>
          }
        />

        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="vehicles/:slug" element={<VehicleDetailPage />} />
          <Route path="enquiry" element={<EnquiryPage />} />
          <Route path="book-test-drive" element={<TestDrivePage />} />
          <Route path="service" element={<ServicePage />} />
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="terms-and-conditions" element={<TermsPage />} />
          <Route path="404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <RouterShell />
    </BrowserRouter>
  </React.StrictMode>
);