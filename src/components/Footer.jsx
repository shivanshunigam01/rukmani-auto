import { footerLinks, footerBrand } from '../data/footer.js';
import { dealership } from '../config/dealership.js';
import LoginDropdown from './LoginDropdown.jsx';

function LinkList({ links, className = 'links-list' }) {
  return (
    <ul className={className}>
      {links.map((link) => (
        <li key={link.label}>
          <a href={link.href} {...(link.newTab ? { target: '_blank', rel: 'noreferrer' } : {})}>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function SocialList() {
  return (
    <ul className="social-list">
      {footerLinks.social.map((s) => (
        <li className={s.className} key={s.className}>
          <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.className.replace('ftr-', '')} />
        </li>
      ))}
    </ul>
  );
}

function TollFree({ title }) {
  return (
    <>
      <h4 className="tollno-head">Toll Free Number</h4>
      <a href={footerBrand.tollFree.href} className="toll-free-no" title={title}>
        {footerBrand.tollFree.label}
      </a>
    </>
  );
}

export default function Footer() {
  return (
    <footer id="site-footer" className="site-footer dynamic-footer footer-has-copyright">
      <div className="cust-container">
        <div className="footer-top-wrap">
          <div className="footer-top">
            <div className="cmpny-wrap">
              <h4>Company</h4>
              <LinkList links={footerLinks.company} />
            </div>

            <div className="vehicle-experties-wrap">
              <div className="ftr-vehicles">
                <h4>Commercial Vehicles</h4>
                <LinkList links={footerLinks.commercial} />
              </div>
              <div className="ftr-experties">
                <h4>Special Vehicles</h4>
                <LinkList links={footerLinks.special} />
                <h4 className="ftrevtoppadd">Electric Vehicle</h4>
                <LinkList links={footerLinks.ev} />
              </div>
            </div>

            <div className="quicklink-newsroom-wrap">
              <div className="ftr-quicklinks">
                <h4>Quick Links</h4>
                <LinkList links={footerLinks.quick} />
                <h4 className="socl-head">Follow us</h4>
                <SocialList />
              </div>
              <div className="ftr-newsroom">
                <h4>Media &amp; Events</h4>
                <LinkList links={footerLinks.media} />
                <TollFree />
                <LoginDropdown />
              </div>
            </div>

            {/* Shown instead of the columns above on tablet widths. */}
            <div className="tab-extra-div">
              <TollFree title="Call Us" />
              <h4 className="socl-head">Follow us</h4>
              <SocialList />
              <LoginDropdown />
            </div>
          </div>

          <div className="footer-bottom">
            <div className="ftr-logo-wrap">
              <a href="/">
                <img src={footerBrand.logo} alt="Force Motors" />
              </a>
            </div>
            <div className="pts-wrap">
              <LinkList links={footerLinks.legal} className="pts-list" />
            </div>
            <div className="rights-wrap">
              <span>© {new Date().getFullYear()} Force Motors Limited. – All Rights Reserved.</span>
              <a href={footerBrand.agencyHref} target="_blank" rel="noreferrer">
                <img src={footerBrand.agencyLogo} alt="" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
