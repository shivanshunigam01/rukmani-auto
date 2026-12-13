import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AOS from 'aos';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingContact from '../components/FloatingContact.jsx';
import EnquiryPopup from '../components/EnquiryPopup.jsx';
import useScrollDirection from '../hooks/useScrollDirection.js';
import useBodyClass from '../hooks/useBodyClass.js';

/** Header, footer, and enquiry chrome shared by all standard pages (not Traveller N). */
export default function SiteLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryPreset, setEnquiryPreset] = useState({ model: '', message: '' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  useScrollDirection();
  useBodyClass('unscroll', enquiryOpen || mobileMenuOpen || megaMenuOpen);

  useEffect(() => {
    AOS.init();
  }, []);

  const closeEnquiry = () => {
    setEnquiryOpen(false);
    setEnquiryPreset({ model: '', message: '' });
  };

  return (
    <>
      <Header
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuChange={setMobileMenuOpen}
        megaMenuOpen={megaMenuOpen}
        onMegaMenuOpenChange={setMegaMenuOpen}
      />

      <main
        id="content"
        className={`site-main page type-page status-publish hentry${isHome ? ' home page page-id-2 elementor-page elementor-page-2' : ' site-layout-inner'}`}
      >
        <div className={isHome ? 'page-content' : 'page-content page-content-inner'}>
          {isHome ? (
            <div className="elementor elementor-2">
              <Outlet />
            </div>
          ) : (
            <Outlet />
          )}
        </div>
      </main>

      <Footer />
      <FloatingContact />
      <EnquiryPopup
        open={enquiryOpen}
        onClose={closeEnquiry}
        initialModel={enquiryPreset.model}
        initialMessage={enquiryPreset.message}
      />
    </>
  );
}