import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import AOS from 'aos';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import FloatingContact from './components/FloatingContact.jsx';
import EnquiryPopup from './components/EnquiryPopup.jsx';
import useScrollDirection from './hooks/useScrollDirection.js';
import useBodyClass from './hooks/useBodyClass.js';

// Page imports
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import VehiclesPage from './pages/VehiclesPage.jsx';
import VehicleDetailPage from './pages/VehicleDetailPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import EnquiryPage from './pages/EnquiryPage.jsx';
import TestDrivePage from './pages/TestDrivePage.jsx';
import ServicePage from './pages/ServicePage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import TermsPage from './pages/TermsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useScrollDirection();
  useBodyClass('unscroll', enquiryOpen || mobileMenuOpen);

  useEffect(() => {
    AOS.init();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Header mobileMenuOpen={mobileMenuOpen} onMobileMenuChange={setMobileMenuOpen} />

      <main id="content" className="site-main page type-page status-publish hentry">
        <div className="page-content">
          <div className="elementor elementor-2">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/vehicles" element={<VehiclesPage />} />
              <Route path="/vehicles/:slug" element={<VehicleDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/enquiry" element={<EnquiryPage />} />
              <Route path="/book-test-drive" element={<TestDrivePage />} />
              <Route path="/service" element={<ServicePage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingContact />
      <EnquiryPopup open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </>
  );
}
