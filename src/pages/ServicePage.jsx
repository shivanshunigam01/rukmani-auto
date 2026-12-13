import { Fragment, useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import pageCss from '../styles/service-page.css?inline';
import usePageStyles from '../hooks/usePageStyles.js';
import useScrollDirection from '../hooks/useScrollDirection.js';
import useBodyClass from '../hooks/useBodyClass.js';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingContact from '../components/FloatingContact.jsx';
import { vehicleStrip } from '../data/home.js';
import { banner, intro, services, whyChoose, booking, roadside, contact } from '../data/servicePage.js';
import { saveEnquiry } from '../admin/store/enquiryStore.js';

/*
 * Service & Customer Support (/service).
 * Self-contained like the other pages: it renders the app's own Header, Footer and FloatingContact.
 * Banner, breadcrumb, .page-overview and .forcethembtn come from the global site.css;
 * the new sections use service-page.css (classes start with "rs-").
 * The "Schedule Service" form saves bookings to the admin panel (Enquiries → type "Service booking").
 */

const icons = {
  maintenance: (
    <>
      <circle cx="24" cy="24" r="7" />
      <path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.2 4.2M33.2 33.2l4.2 4.2M10.6 37.4l4.2-4.2M33.2 14.8l4.2-4.2" />
    </>
  ),
  repair: <path d="M29.5 9.5a8 8 0 0 0-10 10L8 31a3.5 3.5 0 0 0 5 5l11.5-11.5a8 8 0 0 0 10-10l-5 5-4.5-1-1-4.5z" />,
  parts: (
    <>
      <path d="M24 5l16 9v20l-16 9-16-9V14z" />
      <path d="M8 14l16 9 16-9M24 23v20" />
    </>
  ),
  shield: (
    <>
      <path d="M24 6l15 5v11c0 9.5-6.4 17-15 20-8.6-3-15-10.5-15-20V11z" />
      <path d="M17 24l5 5 9-10" />
    </>
  ),
  roadside: (
    <>
      <path d="M4 30h4l4-10h16l5 7h7a3 3 0 0 1 3 3v4H4z" />
      <circle cx="13" cy="36" r="4" />
      <circle cx="35" cy="36" r="4" />
      <path d="M30 6l-6 8M36 10l-6 6M24 6v4" />
    </>
  ),
  inspection: (
    <>
      <circle cx="21" cy="21" r="12" />
      <path d="M30 30l11 11M15 21l4 4 8-8" />
    </>
  ),
  custom: (
    <>
      <path d="M8 40V28M8 20V8M24 40V24M24 16V8M40 40V32M40 24V8" />
      <path d="M3 28h10M19 16h10M35 32h10" />
    </>
  ),
  check: <path d="M10 25l9 9 19-20" />,
  phone: <path d="M14 6h7l3 9-4.5 3a24 24 0 0 0 12.5 12.5L35 26l9 3v7a4 4 0 0 1-4 4A34 34 0 0 1 8 10a4 4 0 0 1 4-4z" />,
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
  arrow: <path d="M10 24h28M28 14l10 10-10 10" />,
};

function Icon({ name }) {
  return (
    <svg className="rs-icon" viewBox="0 0 48 48" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function SectionTitle({ title, subtitle, light, center }) {
  return (
    <div className={`rs-title${light ? ' rs-title--light' : ''}${center ? ' rs-title--center' : ''}`} data-aos="fadeInDown">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const emptyForm = {
  name: '',
  phone: '',
  email: '',
  vehicle: '',
  regNo: '',
  service: services.items[0].title,
  date: '',
  slot: booking.slots[0],
  km: '',
  message: '',
};

/** Service booking form. Saves to the admin panel, then offers WhatsApp as an extra. */
function BookingForm({ presetService, formRef }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [sent, setSent] = useState(null);
  const [failed, setFailed] = useState('');

  // A "Book this service" click on a service card pre-selects it.
  useEffect(() => {
    if (presetService?.title) {
      setForm((f) => ({ ...f, service: presetService.title }));
      setSent(null);
    }
  }, [presetService]);

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Please enter your name';
    if (!/^(\+?91[\s-]?)?[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) er.phone = 'Please enter a valid 10-digit mobile number';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) er.email = 'Please enter a valid email address';
    if (!form.vehicle) er.vehicle = 'Please select your vehicle';
    if (!form.date) er.date = 'Please choose a preferred date';
    else if (form.date < todayISO()) er.date = 'Please choose today or a later date';
    if (form.km && !/^\d{1,7}$/.test(form.km.replace(/[,\s]/g, ''))) er.km = 'Please enter numbers only';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const prettyDate = (iso) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

  const submit = async (e) => {
    e.preventDefault();
    setFailed('');
    if (!validate()) {
      formRef.current?.querySelector('.has-error input, .has-error select')?.focus();
      return;
    }
    setSaving(true);
    try {
      const details = {
        'Service required': form.service,
        'Preferred date': prettyDate(form.date),
        'Preferred time': form.slot,
        'Registration no.': form.regNo.toUpperCase(),
        'Odometer (km)': form.km.replace(/[,\s]/g, ''),
      };
      const saved = await saveEnquiry({
        name: form.name,
        mobile: form.phone,
        email: form.email,
        model: form.vehicle === 'Other Force vehicle' ? '' : form.vehicle,
        type: 'Service booking',
        message: form.message,
        source: 'Service booking form',
        page: window.location.pathname,
        consent: true,
        details,
      });
      const text = [
        'Hello Rukmani Auto, I would like to book a service.',
        `Booking ref: ${saved.ref}`,
        `Service: ${form.service}`,
        `Vehicle: ${form.vehicle}${form.regNo ? ` (${form.regNo.toUpperCase()})` : ''}`,
        `Preferred: ${prettyDate(form.date)}, ${form.slot}`,
        `Name: ${form.name.trim()}`,
        `Phone: ${form.phone.trim()}`,
        form.message.trim() && `Note: ${form.message.trim()}`,
      ]
        .filter(Boolean)
        .join('\n');
      setSent({ ref: saved.ref, date: prettyDate(form.date), slot: form.slot, service: form.service, text });
      setForm(emptyForm);
    } catch {
      setFailed(`Sorry, we could not save your booking. Please call ${contact.phoneDisplay}.`);
    } finally {
      setSaving(false);
    }
  };

  if (sent) {
    return (
      <div className="rs-form rs-form--done" role="status" ref={formRef}>
        <div className="rs-done">
          <span className="rs-done__icon">
            <Icon name="check" />
          </span>
          <div>
            <h3>Service request received!</h3>
            <p>
              Booking reference <strong>{sent.ref}</strong>
              <br />
              {sent.service} · {sent.date} · {sent.slot}
            </p>
            <p className="rs-done__note">Our service team will call you to confirm the appointment.</p>
          </div>
        </div>
        <div className="rs-form__actions">
          <a className="forcethembtn bluebtn" href={`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(sent.text)}`} target="_blank" rel="noopener noreferrer">
            <span>Also send on WhatsApp</span>
          </a>
          <button type="button" className="forcethembtn whtbtn" onClick={() => setSent(null)}>
            <span>Book another service</span>
          </button>
        </div>
      </div>
    );
  }

  const field = (key, label, input, { required, full } = {}) => (
    <label className={`rs-field${errors[key] ? ' has-error' : ''}${full ? ' rs-field--full' : ''}`}>
      <span>
        {label}
        {required && ' *'}
      </span>
      {input}
      {errors[key] && <em>{errors[key]}</em>}
    </label>
  );

  return (
    <form className="rs-form" onSubmit={submit} noValidate ref={formRef}>
      <div className="rs-form__grid">
        {field('name', 'Full Name', <input type="text" value={form.name} onChange={update('name')} placeholder="Your name" autoComplete="name" />, { required: true })}
        {field('phone', 'Mobile Number', <input type="tel" value={form.phone} onChange={update('phone')} placeholder="10-digit mobile number" autoComplete="tel" inputMode="tel" />, { required: true })}
        {field(
          'vehicle',
          'Vehicle',
          <select value={form.vehicle} onChange={update('vehicle')}>
            <option value="">Select your vehicle</option>
            {booking.vehicles.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>,
          { required: true },
        )}
        {field('regNo', 'Registration Number', <input type="text" value={form.regNo} onChange={update('regNo')} placeholder="e.g. OD 08 AB 1234" autoComplete="off" style={{ textTransform: 'uppercase' }} />)}
        {field(
          'service',
          'Service Required',
          <select value={form.service} onChange={update('service')}>
            {services.items.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
          </select>,
          { required: true },
        )}
        {field('km', 'Odometer Reading (km)', <input type="text" value={form.km} onChange={update('km')} placeholder="e.g. 45000" inputMode="numeric" />)}
        {field('date', 'Preferred Date', <input type="date" value={form.date} min={todayISO()} onChange={update('date')} />, { required: true })}
        {field(
          'slot',
          'Preferred Time',
          <select value={form.slot} onChange={update('slot')}>
            {booking.slots.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>,
        )}
        {field('email', 'Email', <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com (optional)" autoComplete="email" />, { full: true })}
        {field('message', 'Describe the issue / notes', <textarea rows="3" value={form.message} onChange={update('message')} placeholder="e.g. Brake noise, AC not cooling, due for 40,000 km service" />, { full: true })}
      </div>
      {failed && (
        <p className="rs-form__error" role="alert">
          {failed}
        </p>
      )}
      <div className="rs-form__actions">
        <button type="submit" className="forcethembtn bluebtn" disabled={saving}>
          <span>{saving ? 'Booking…' : 'Book Service Appointment'}</span>
        </button>
        <a className="rs-form__call" href={contact.phoneHref}>
          or call {contact.phoneDisplay}
        </a>
      </div>
    </form>
  );
}

export default function ServicePage() {
  usePageStyles(pageCss, {
    addBodyClasses: 'page page-service-rukmani',
    removeBodyClasses: 'home page-id-2 elementor-page-2',
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [preset, setPreset] = useState(null);
  const bookingRef = useRef(null);
  const formRef = useRef(null);

  useScrollDirection();
  useBodyClass('unscroll', mobileMenuOpen);

  useEffect(() => {
    document.title = 'Service & Customer Support - Rukmani Auto, Bhawanipatna';
    AOS.init();
    // Support links like /service#book
    if (window.location.hash === '#book') setTimeout(() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' }), 300);
  }, []);

  const goToBooking = (service) => {
    // New object each click so picking the same service twice still triggers the preset.
    if (service) setPreset({ title: service });
    bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => formRef.current?.querySelector('input')?.focus({ preventScroll: true }), 700);
  };

  return (
    <>
      <Header mobileMenuOpen={mobileMenuOpen} onMobileMenuChange={setMobileMenuOpen} />

      {/* Banner: same markup as the other pages, styled by site.css */}
      <section className="inner-banner">
        <div className="inner-banner-img">
          {banner.video ? (
            <video className="desktop_banner rs-banner-video" src={banner.video} poster={banner.desktop} autoPlay muted loop playsInline aria-hidden="true" />
          ) : (
            <img src={banner.desktop} className="desktop_banner" alt="Force Motors vehicles at the Rukmani Auto service centre" />
          )}
          <img src={banner.mobile} className="mobile_banner" alt="Force Motors vehicles at the Rukmani Auto service centre" />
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

      <main id="content" className="site-main page type-page status-publish hentry rs-page">
        {/* Intro */}
        <section className="page-overview rs-intro">
          <div className="cust-container">
            <h4 data-aos="fadeInDown">{intro.heading}</h4>
            <p data-aos="fadeInUp">{intro.text}</p>
            <div className="rs-buttons" data-aos="fadeInUp" data-aos-delay="200">
              <a
                href="#book"
                className="forcethembtn bluebtn"
                onClick={(e) => {
                  e.preventDefault();
                  goToBooking();
                }}
              >
                <span>Schedule Service</span>
              </a>
              <a href={contact.phoneHref} className="forcethembtn whtbtn">
                <span>Call {contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Our Services Include */}
        <section className="rs-services">
          <div className="cust-container">
            <SectionTitle title={services.title} subtitle={services.subtitle} light />
            <ul className="rs-services__grid">
              {services.items.map((s, i) => (
                <li key={s.title} className="rs-svc" data-aos="fadeInUp" data-aos-delay={(i % 4) * 100}>
                  <span className="rs-svc__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="rs-svc__icon">
                    <Icon name={s.icon} />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <button type="button" className="rs-svc__book" onClick={() => goToBooking(s.title)}>
                    Book this service <Icon name="arrow" />
                  </button>
                </li>
              ))}
              <li className="rs-svc rs-svc--cta" data-aos="fadeInUp" data-aos-delay="300">
                <h3>Not sure what your vehicle needs?</h3>
                <p>Tell us the problem and our technicians will advise you.</p>
                <a href={contact.whatsapp} className="forcethembtn whtbtn" target="_blank" rel="noopener noreferrer">
                  <span>Ask on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* Why Choose */}
        <section className="rs-why">
          <div className="cust-container rs-why__grid">
            <div className="rs-why__media" data-aos="fadeInRight">
              <img src={whyChoose.image} alt="Force Traveller on a service lift with a vehicle health checklist" width="1200" height="820" />
            </div>
            <div>
              <SectionTitle title={whyChoose.title} />
              <ul className="rs-why__list">
                {whyChoose.items.map((item, i) => (
                  <li key={item} data-aos="fadeInUp" data-aos-delay={i * 80}>
                    <span className="rs-why__check">
                      <Icon name="check" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Schedule Service */}
        <section className="rs-book" id="book" ref={bookingRef}>
          <div className="cust-container">
            <SectionTitle title={booking.title} subtitle={booking.subtitle} light />
            <ol className="rs-steps" data-aos="fadeInUp">
              {booking.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="rs-steps__num">{i + 1}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="rs-book__grid">
              <div className="rs-book__form" data-aos="fadeInUp">
                <BookingForm presetService={preset} formRef={formRef} />
              </div>
              <aside className="rs-book__side" data-aos="fadeInLeft">
                <h3>Service Desk</h3>
                <ul>
                  <li>
                    <Icon name="phone" />
                    <div>
                      <span>Call</span>
                      <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
                    </div>
                  </li>
                  <li>
                    <Icon name="whatsapp" />
                    <div>
                      <span>WhatsApp</span>
                      <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                        Message us
                      </a>
                    </div>
                  </li>
                  <li>
                    <Icon name="mail" />
                    <div>
                      <span>Email</span>
                      <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    </div>
                  </li>
                  <li>
                    <Icon name="pin" />
                    <div>
                      <span>Service centre</span>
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
              </aside>
            </div>
          </div>
        </section>

        {/* Roadside CTA */}
        <section className="rs-roadside">
          <div className="cust-container rs-roadside__inner" data-aos="fadeInUp">
            <span className="rs-roadside__icon">
              <Icon name="roadside" />
            </span>
            <div>
              <h2>{roadside.title}</h2>
              <p>{roadside.text}</p>
            </div>
            <a href={contact.phoneHref} className="rs-roadside__btn">
              <Icon name="phone" />
              <span>Call {contact.phoneDisplay}</span>
            </a>
          </div>
        </section>

        {/* Vehicle strip, as on the other pages */}
        <section className="rs-strip">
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

      <Footer />
      <FloatingContact />
    </>
  );
}
