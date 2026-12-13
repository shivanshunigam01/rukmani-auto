import { Fragment, useEffect, useState } from 'react';
import AOS from 'aos';
import pageCss from '../styles/about-page.css?inline';
import usePageStyles from '../hooks/usePageStyles.js';
import useScrollDirection from '../hooks/useScrollDirection.js';
import useBodyClass from '../hooks/useBodyClass.js';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingContact from '../components/FloatingContact.jsx';
import { ThemeButton } from '../components/Elementor.jsx';
import { vehicleStrip } from '../data/home.js';
import { banner, overview, dealership, vehicleRange, services, contact } from '../data/aboutPage.js';

const ABOUT_MENU_ID = 'menu-item-about';

/*
 * About Rukmani Auto (/about).
 * Self-contained like the Vehicles and Traveller pages: it renders the app's own Header,
 * Footer and popups. The banner, breadcrumb and buttons use the global site.css classes;
 * the new sections use about-page.css (classes start with "ra-").
 */

const icons = {
  steering: (
    <>
      <circle cx="24" cy="24" r="17" />
      <circle cx="24" cy="24" r="4" />
      <path d="M7.5 21h12.6M27.9 21h12.6M24 28v13" />
    </>
  ),
  finance: (
    <>
      <rect x="6" y="12" width="36" height="24" rx="3" />
      <path d="M6 19h36M12 29h8" />
      <path d="M32 26h4l-3 5" />
    </>
  ),
  service: (
    <path d="M29.5 9.5a8 8 0 0 0-10 10L8 31a3.5 3.5 0 0 0 5 5l11.5-11.5a8 8 0 0 0 10-10l-5 5-4.5-1-1-4.5z" />
  ),
  parts: (
    <>
      <circle cx="24" cy="24" r="6" />
      <path d="M24 6v6M24 36v6M6 24h6M36 24h6M11.3 11.3l4.2 4.2M32.5 32.5l4.2 4.2M11.3 36.7l4.2-4.2M32.5 15.5l4.2-4.2" />
    </>
  ),
  shield: (
    <>
      <path d="M24 6l15 5v11c0 9.5-6.4 17-15 20-8.6-3-15-10.5-15-20V11z" />
      <path d="M17 24l5 5 9-10" />
    </>
  ),
  phone: (
    <path d="M14 6h7l3 9-4.5 3a24 24 0 0 0 12.5 12.5L35 26l9 3v7a4 4 0 0 1-4 4A34 34 0 0 1 8 10a4 4 0 0 1 4-4z" />
  ),
  mail: (
    <>
      <rect x="6" y="11" width="36" height="26" rx="3" />
      <path d="M7 13l17 13 17-13" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M8 40l2.6-8.2A16 16 0 1 1 17 38z" />
      <path d="M18 17c0 7 5 12 12 13l2.5-3.5-4-2-2 2c-2-1-4-3-5-5l2-2-2-4z" />
    </>
  ),
  pin: (
    <>
      <path d="M24 43s14-12.5 14-24a14 14 0 0 0-28 0c0 11.5 14 24 14 24z" />
      <circle cx="24" cy="19" r="5" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg className="ra-icon" viewBox="0 0 48 48" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function SectionTitle({ title, subtitle, light }) {
  return (
    <div className={`ra-title${light ? ' ra-title--light' : ''}`} data-aos="fadeInDown">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export default function AboutPage() {
  usePageStyles(pageCss, {
    addBodyClasses: 'page page-about-rukmani',
    removeBodyClasses: 'home page-id-2 elementor-page-2',
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  useScrollDirection();
  useBodyClass('unscroll', mobileMenuOpen || megaMenuOpen);

  useEffect(() => {
    document.title = 'About Rukmani Auto - Authorised Force Motors Dealer, Bhawanipatna';
    AOS.init();

    const items = document.querySelectorAll(`.${ABOUT_MENU_ID}`);
    items.forEach((li) => li.classList.add('current-menu-item'));
    return () => items.forEach((li) => li.classList.remove('current-menu-item'));
  }, []);

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&z=14&output=embed`;
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapQuery)}`;

  return (
    <>
      <Header
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuChange={setMobileMenuOpen}
        megaMenuOpen={megaMenuOpen}
        onMegaMenuOpenChange={setMegaMenuOpen}
      />

      <section className="inner-banner">
        <div className="inner-banner-img">
          <img
            src={banner.desktop}
            className="desktop_banner"
            alt="Force Motors vehicles at Rukmani Auto"
            width={1024}
            height={524}
            decoding="async"
          />
          <img
            src={banner.mobile}
            className="mobile_banner"
            alt="Force Motors vehicles at Rukmani Auto"
            width={714}
            height={1024}
            decoding="async"
          />
          <div className="page-copyline">
            <h2>
              {banner.copyLines.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && (
                    <>
                      {' '}
                      <br />
                    </>
                  )}
                  {line}
                </Fragment>
              ))}
            </h2>
          </div>
        </div>
        <div className="cust-container title-breadcrumbs">
          <div className="breadcrumbinner">
            <div className="breadcrumbtxt">
              <span>
                <span>
                  <a href="/">Home</a>
                </span>{' '}
                <span className="seprator"> + </span>{' '}
                <span className="breadcrumb_last" aria-current="page">
                  <strong>{banner.title}</strong>
                </span>
              </span>
            </div>
          </div>
          <div className="page-title">
            <h1>{banner.title}</h1>
          </div>
        </div>
      </section>

      <main id="content" className="site-main page type-page status-publish hentry ra-page">
        <section className="page-overview ra-overview">
          <div className="cust-container">
            <h4 data-aos="fadeInDown">{overview.heading}</h4>
            <p data-aos="fadeInUp">{overview.text}</p>
            <ul className="ra-highlights" data-aos="fadeInUp" data-aos-delay="200">
              {overview.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ra-dealership">
          <div className="cust-container ra-dealership__grid">
            <div className="ra-dealership__media" data-aos="fadeInRight">
              <img
                src={dealership.image}
                alt="Rukmani Auto showroom with Force Motors vehicles"
                width="1200"
                height="820"
                loading="lazy"
              />
            </div>
            <div className="ra-dealership__copy">
              <SectionTitle title={dealership.title} subtitle={dealership.subtitle} />
              <p data-aos="fadeInUp">{dealership.text}</p>
              <div className="ra-location" data-aos="fadeInUp">
                <Icon name="pin" />
                <span>{dealership.location}</span>
              </div>
              <div className="ra-buttons" data-aos="fadeInUp" data-aos-delay="200">
                <a
                  href="/book-test-drive"
                  className="forcethembtn bluebtn"
                >
                  <span>Book a Test Drive</span>
                </a>
                <ThemeButton href={directions} newTab>
                  Get Directions
                </ThemeButton>
              </div>
            </div>
          </div>
        </section>

        <section className="ra-range">
          <div className="cust-container">
            <SectionTitle title={vehicleRange.title} subtitle={vehicleRange.intro} light />
            <div className="ra-range__grid">
              {vehicleRange.items.map((item, i) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="ra-card"
                  data-aos="fadeInUp"
                  data-aos-delay={i * 150}
                >
                  <div className="ra-card__img">
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </div>
                  <div className="ra-card__body">
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                    <span className="ra-card__more">Explore</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="ra-services">
          <div className="cust-container">
            <SectionTitle title={services.title} subtitle={services.intro} />
            <ul className="ra-services__grid">
              {services.items.map((item, i) => (
                <li key={item.name} className="ra-service" data-aos="fadeInUp" data-aos-delay={i * 120}>
                  <span className="ra-service__icon">
                    <Icon name={item.icon} />
                  </span>
                  <h3>{item.name}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ra-contact">
          <div className="cust-container ra-contact__grid">
            <div className="ra-contact__info">
              <SectionTitle title="Contact Us" subtitle="Visit our showroom or reach us on call, email or WhatsApp." light />
              <ul className="ra-contact__list">
                <li data-aos="fadeInUp">
                  <Icon name="phone" />
                  <div>
                    <span>Phone</span>
                    <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
                  </div>
                </li>
                <li data-aos="fadeInUp" data-aos-delay="100">
                  <Icon name="mail" />
                  <div>
                    <span>Email</span>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </div>
                </li>
                <li data-aos="fadeInUp" data-aos-delay="200">
                  <Icon name="whatsapp" />
                  <div>
                    <span>WhatsApp</span>
                    <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                      Message us
                    </a>
                  </div>
                </li>
                <li data-aos="fadeInUp" data-aos-delay="300">
                  <Icon name="pin" />
                  <div>
                    <span>Address</span>
                    <address>
                      {contact.addressLines.map((line, i) => (
                        <Fragment key={line}>
                          {i > 0 && <br />}
                          {line}
                        </Fragment>
                      ))}
                    </address>
                  </div>
                </li>
              </ul>
              <div className="ra-buttons" data-aos="fadeInUp" data-aos-delay="300">
                <a href={contact.phoneHref} className="forcethembtn bluebtn">
                  <span>Call Now</span>
                </a>
                <a href={contact.whatsapp} className="forcethembtn whtbtn" target="_blank" rel="noopener noreferrer">
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
            <div className="ra-contact__map" data-aos="fadeInLeft">
              <iframe
                title="Rukmani Auto location map"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <section className="ra-strip">
          <img src={vehicleStrip.mobile} className="mob-vehicle-strip" alt="" />
          <ul className="abt-vehicle-list">
            {vehicleStrip.items.map((item) => (
              <li key={item.image}>
                <img
                  src={item.image}
                  alt="vehicle"
                  data-aos={item.aos}
                  data-aos-delay={item.delay}
                  data-aos-duration="1000"
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
      <FloatingContact />
    </>
  );
}