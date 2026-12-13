import { Fragment, useEffect, useState } from 'react';
import AOS from 'aos';
import pageCss from '../styles/contact-page.css?inline';
import usePageStyles from '../hooks/usePageStyles.js';
import useScrollDirection from '../hooks/useScrollDirection.js';
import useBodyClass from '../hooks/useBodyClass.js';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingContact from '../components/FloatingContact.jsx';
import { vehicleStrip } from '../data/home.js';
import { banner, intro, cards, enquiry, location, contact } from '../data/contactPage.js';
import { saveEnquiry } from '../admin/store/enquiryStore.js';

/*
 * Contact Rukmani Auto (/contact).
 * Self-contained like the other pages: it renders the app's own Header, Footer and popups.
 * Banner, breadcrumb, .page-overview and .forcethembtn come from the global site.css;
 * the new sections use contact-page.css (classes start with "rc-").
 */

const icons = {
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
    <svg className="rc-icon" viewBox="0 0 48 48" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function SectionTitle({ title, subtitle, light }) {
  return (
    <div className={`rc-title${light ? ' rc-title--light' : ''}`} data-aos="fadeInDown">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

const emptyForm = { name: '', phone: '', email: '', type: enquiry.types[0], vehicle: '', message: '' };

/**
 * Enquiry form: validates, saves the enquiry to the admin panel, then lets the
 * customer optionally send the same details on WhatsApp.
 */
function EnquiryForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [sent, setSent] = useState(null); // { ref, text }
  const [failed, setFailed] = useState('');

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Please enter your name';
    if (!/^(\+?91[\s-]?)?[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) er.phone = 'Please enter a valid 10-digit mobile number';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) er.email = 'Please enter a valid email address';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const messageText = (ref) =>
    [
      'Hello Rukmani Auto,',
      ref && `Enquiry ref: ${ref}`,
      `Enquiry: ${form.type}`,
      form.vehicle && `Vehicle: ${form.vehicle}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.message.trim() && `Message: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

  const submit = async (e) => {
    e.preventDefault();
    setFailed('');
    if (!validate()) return;
    setSaving(true);
    try {
      const saved = await saveEnquiry({
        name: form.name,
        mobile: form.phone,
        email: form.email,
        model: form.vehicle === 'Not sure yet' ? '' : form.vehicle,
        type: form.type,
        message: form.message,
        source: 'Contact page form',
        page: window.location.pathname,
        consent: true,
      });
      setSent({ ref: saved.ref, text: messageText(saved.ref) });
      setForm(emptyForm);
    } catch {
      setFailed(`Sorry, we could not submit your enquiry. Please call ${contact.phoneDisplay}.`);
    } finally {
      setSaving(false);
    }
  };

  if (sent) {
    return (
      <div className="rc-form rc-form--done" role="status">
        <p className="rc-form__sent">
          <strong>Thank you! Your enquiry has been submitted.</strong>
          <br />
          Reference number: <strong>{sent.ref}</strong>. Our team will contact you shortly.
        </p>
        <div className="rc-form__actions">
          <a
            className="forcethembtn bluebtn"
            href={`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(sent.text)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Also send on WhatsApp</span>
          </a>
          <button type="button" className="forcethembtn whtbtn" onClick={() => setSent(null)}>
            <span>Send another enquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="rc-form" onSubmit={submit} noValidate>
      <div className="rc-form__row">
        <label className={errors.name ? 'has-error' : ''}>
          <span>Full Name *</span>
          <input type="text" value={form.name} onChange={update('name')} placeholder="Your name" autoComplete="name" />
          {errors.name && <em>{errors.name}</em>}
        </label>
        <label className={errors.phone ? 'has-error' : ''}>
          <span>Mobile Number *</span>
          <input type="tel" value={form.phone} onChange={update('phone')} placeholder="10-digit mobile number" autoComplete="tel" inputMode="tel" />
          {errors.phone && <em>{errors.phone}</em>}
        </label>
      </div>
      <div className="rc-form__row">
        <label className={errors.email ? 'has-error' : ''}>
          <span>Email</span>
          <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com (optional)" autoComplete="email" />
          {errors.email && <em>{errors.email}</em>}
        </label>
        <label>
          <span>Enquiry For</span>
          <select value={form.type} onChange={update('type')}>
            {enquiry.types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span>Vehicle</span>
        <select value={form.vehicle} onChange={update('vehicle')}>
          <option value="">Select a vehicle (optional)</option>
          {enquiry.vehicles.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Message</span>
        <textarea rows="4" value={form.message} onChange={update('message')} placeholder="How can we help you?" />
      </label>
      {failed && (
        <p className="rc-form__error" role="alert">
          {failed}
        </p>
      )}
      <div className="rc-form__actions">
        <button type="submit" className="forcethembtn bluebtn" disabled={saving}>
          <span>{saving ? 'Submitting…' : 'Submit Enquiry'}</span>
        </button>
      </div>
    </form>
  );
}

export default function ContactPage() {
  usePageStyles(pageCss, {
    addBodyClasses: 'page page-contact-rukmani',
    removeBodyClasses: 'home page-id-2 elementor-page-2',
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  useScrollDirection();
  useBodyClass('unscroll', mobileMenuOpen || megaMenuOpen);

  useEffect(() => {
    document.title = 'Contact Rukmani Auto - Authorised Force Motors Dealer, Bhawanipatna';
    AOS.init();
  }, []);

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&z=14&output=embed`;
  const directions = cards.find((c) => c.kind === 'pin').href;

  return (
    <>
      <Header
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuChange={setMobileMenuOpen}
        megaMenuOpen={megaMenuOpen}
        onMegaMenuOpenChange={setMegaMenuOpen}
      />

      {/* Banner: same markup as the Vehicles page, styled by site.css */}
      <section className="inner-banner">
        <div className="inner-banner-img">
          <img src={banner.desktop} className="desktop_banner" alt="Force Motors vehicles at Rukmani Auto" />
          <img src={banner.mobile} className="mobile_banner" alt="Force Motors vehicles at Rukmani Auto" />
          <div className="page-copyline">
            <h2>
              {banner.copyLines.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && <>{' '}<br /></>}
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

      <main id="content" className="site-main page type-page status-publish hentry rc-page">
        {/* Get in Touch */}
        <section className="page-overview rc-intro">
          <div className="cust-container">
            <h4 data-aos="fadeInDown">{intro.heading}</h4>
            <p data-aos="fadeInUp">{intro.text}</p>
            <div className="rc-buttons" data-aos="fadeInUp" data-aos-delay="200">
              <a href={contact.phoneHref} className="forcethembtn bluebtn">
                <span>Call {contact.phoneDisplay}</span>
              </a>
              <a href={contact.whatsapp} className="forcethembtn whtbtn" target="_blank" rel="noopener noreferrer">
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* Contact cards */}
        <section className="rc-cards">
          <div className="cust-container">
            <ul className="rc-cards__grid">
              {cards.map((card, i) => (
                <li key={card.kind} className={`rc-card rc-card--${card.kind}`} data-aos="fadeInUp" data-aos-delay={i * 120}>
                  <span className="rc-card__icon">
                    <Icon name={card.kind} />
                  </span>
                  <span className="rc-card__label">{card.label}</span>
                  <a
                    className="rc-card__value"
                    href={card.href}
                    {...(card.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {card.value}
                  </a>
                  <a
                    className="rc-card__action"
                    href={card.href}
                    {...(card.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {card.action}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Enquiry form */}
        <section className="rc-enquiry">
          <div className="cust-container rc-enquiry__grid">
            <div className="rc-enquiry__form">
              <SectionTitle title={enquiry.title} subtitle={enquiry.subtitle} light />
              <EnquiryForm />
            </div>
            <div className="rc-enquiry__media" data-aos="fadeInLeft">
              <img src={enquiry.image} alt="Rukmani Auto showroom with Force Motors vehicles" width="1200" height="820" />
              <div className="rc-hours">
                <Icon name="phone" />
                <div>
                  <span>Sales &amp; Service Helpline</span>
                  <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="rc-location">
          <div className="cust-container">
            <SectionTitle title={location.title} subtitle={location.subtitle} />
            <div className="rc-map" data-aos="fadeInUp">
              <iframe
                title="Rukmani Auto location map"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="rc-map__card">
                <h3>Rukmani Auto</h3>
                <address>
                  {contact.addressLines.map((line, i) => (
                    <Fragment key={line}>
                      {i > 0 && <br />}
                      {line}
                    </Fragment>
                  ))}
                </address>
                <a href={directions} className="forcethembtn bluebtn" target="_blank" rel="noopener noreferrer">
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* WhatsApp call-to-action */}
        <section className="rc-cta">
          <div className="cust-container rc-cta__inner" data-aos="fadeInUp">
            <div>
              <h2>Have a question? Chat with us.</h2>
              <p>Quick answers on prices, test drives, service bookings and spare parts.</p>
            </div>
            <a href={contact.whatsapp} className="rc-cta__btn" target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </section>

        {/* Vehicle strip, as on the home and Vehicles pages */}
        <section className="rc-strip">
          <img src={vehicleStrip.mobile} className="mob-vehicle-strip" alt="" />
          <ul className="abt-vehicle-list">
            {vehicleStrip.items.map((item) => (
              <li key={item.image}>
                <img src={item.image} alt="vehicle" data-aos={item.aos} data-aos-delay={item.delay} data-aos-duration="1000" />
              </li>
            ))}
          </ul>
        </section>
      </main>

      {/* Floating WhatsApp button (bottom-left; the site's own call/email button stays bottom-right) */}
      <a href={contact.whatsapp} className="rc-wa-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <Icon name="whatsapp" />
      </a>

      <Footer />
      <FloatingContact />
    </>
  );
}
