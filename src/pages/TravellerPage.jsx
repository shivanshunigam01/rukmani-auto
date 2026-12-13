import { useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import categoryCss from '../styles/vehicle-category.css?inline';
import usePageStyles from '../hooks/usePageStyles.js';
import useSwiper from '../hooks/useSwiper.js';
import useScrollDirection from '../hooks/useScrollDirection.js';
import useBodyClass from '../hooks/useBodyClass.js';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingContact from '../components/FloatingContact.jsx';
import EnquiryPopup from '../components/EnquiryPopup.jsx';
import { banner, overview, categories, dealer } from '../data/traveller.js';

/*
 * Traveller N category page (/vehicles/traveller).
 * Self-contained: it renders the app's own Header, Footer and popups around its content,
 * so it can sit next to App.jsx without changing it (see main.jsx).
 */

const FUELS = [
  { id: 'diesel', label: 'Diesel' },
  { id: 'cng', label: 'CNG' },
];

/** Horizontal slider of the models in one category. */
function ModelsSlider({ models, onModelEnquire }) {
  const nextRef = useRef(null);
  const prevRef = useRef(null);
  const [sliderRef] = useSwiper(() => ({
    speed: 700,
    loop: false,
    slidesPerView: 6,
    spaceBetween: 0,
    navigation: { nextEl: nextRef.current, prevEl: prevRef.current },
    breakpoints: {
      360: { slidesPerView: 2 },
      768: { slidesPerView: 3 },
      1280: { slidesPerView: 6 },
    },
  }));

  return (
    <ul ref={sliderRef} className="vehicle-models-list models-slider">
      <div className="swiper-wrapper">
        {models.map((model) => (
          <li key={model.name} data-field={model.fuel === 'cng' ? 'CNG' : 'Diesel'} className={`swiper-slide ${model.fuel}`}>
            <a
              href="#."
              onClick={(e) => {
                e.preventDefault();
                onModelEnquire({ model: model.name });
              }}
            >
              <img src={model.image} alt={model.name} />
              <span>{model.name}</span>
            </a>
          </li>
        ))}
      </div>
      <div ref={nextRef} className="swiper-button-next" />
      <div ref={prevRef} className="swiper-button-prev" />
    </ul>
  );
}

function Category({ category, fuel, onEnquire, onModelEnquire }) {
  const models = fuel ? category.models.filter((m) => m.fuel === fuel) : category.models;

  return (
    <div
      className={`business-listing-wrap diesel_cng_post_loop${models.length === 0 ? ' hide' : ''}`}
      style={{ background: `url(${category.background})` }}
    >
      <div className="cust-container">
        <div className="vehicle-category-text">
          <h3>{category.title}</h3>
          <p>{category.text}</p>
          <a
            href="#."
            className="forcethembtn probooknow"
            onClick={(e) => {
              e.preventDefault();
              onEnquire();
            }}
          >
            <span>Enquire Now</span>
          </a>
        </div>
        <div className="vehicle-image">
          <img src={category.image} alt={category.title} />
        </div>
        <div className="vehicle-models-wrap">
          {/* Re-create the slider when the filter changes so Swiper measures the new set of slides. */}
          {models.length > 0 && (
            <ModelsSlider
              key={fuel ?? 'all'}
              models={models}
              onModelEnquire={onModelEnquire}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default function TravellerPage() {
  usePageStyles(categoryCss, {
    addBodyClasses: 'archive tax-vehicles_category term-traveller term-3',
    removeBodyClasses: 'home page page-id-2 elementor-page elementor-page-2',
  });

  // null = show every model; otherwise only that fuel type (categories without one are hidden).
  const [fuel, setFuel] = useState(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryPreset, setEnquiryPreset] = useState({ model: '', message: '' });

  const openEnquiry = (preset = {}) => {
    setEnquiryPreset({
      model: preset.model ?? '',
      message: preset.message ?? '',
    });
    setEnquiryOpen(true);
  };

  const closeEnquiry = () => {
    setEnquiryOpen(false);
    setEnquiryPreset({ model: '', message: '' });
  };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  useScrollDirection();
  useBodyClass('unscroll', enquiryOpen || mobileMenuOpen || megaMenuOpen);

  useEffect(() => {
    document.title = 'Traveller N Archives - Force Motors Limited';
    AOS.init();
  }, []);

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
            alt=""
            width={1920}
            height={984}
            decoding="async"
            fetchPriority="high"
          />
          <img
            src={banner.mobile}
            className="mobile_banner"
            alt=""
            width={714}
            height={1024}
            decoding="async"
            fetchPriority="high"
          />
          <div className="page-copyline">
            <h2>
              {banner.copyTitle} <span>{banner.copyLine}</span>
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
                <span>
                  <a href="/vehicles">Vehicles</a>
                </span>{' '}
                <span className="seprator"> + </span>{' '}
                <span className="breadcrumb_last" aria-current="page">
                  <strong>{banner.title}</strong>
                </span>
              </span>
            </div>
            <div className="brand-logo">
              <img src={banner.brandLogo} className="brand-logo-img" alt={`${banner.title} logo`} />
            </div>
          </div>
          <div className="page-title">
            <h1>{banner.title}</h1>
          </div>
        </div>
      </section>

      <div className="page-overview">
        <div className="cust-container">
          <h4>{overview.heading}</h4>
          <p>{overview.text}</p>
        </div>
      </div>

      <div className="diseal_cng_filter">
        {FUELS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`diseal-cng-btn${fuel === f.id ? ' activefueltype' : ''}`}
            aria-pressed={fuel === f.id}
            onClick={() => setFuel(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="business-category-wrap">
        {categories.map((category) => (
          <Category
            key={category.title}
            category={category}
            fuel={fuel}
            onEnquire={() => openEnquiry()}
            onModelEnquire={openEnquiry}
          />
        ))}
      </div>

      <div className="locate-a-dealer-section">
        <div className="cust-container">
          <h2>{dealer.title}</h2>
          <p>{dealer.text}</p>
          <div className="locatedealer-btn">
            <a href="https://www.forcemotors.com/locate-a-dealer/" className="forcethembtn vehicle-dlr">
              <span>Find a Dealer</span>
            </a>
            <a href="https://www.forcemotors.com/locate-a-dealer/" className="forcethembtn">
              <span>Explore Services</span>
            </a>
          </div>
          <img src={dealer.stripMobile} className="mob-vehicle-strip" alt="" />
          <ul className="abt-vehicle-list" style={{ maxWidth: 1130, margin: '0 auto' }}>
            {dealer.strip.map((src, i) => {
              const fromCentre = i - 4; // the middle vehicle zooms in first, then outwards
              return (
                <li key={src}>
                  <img
                    src={src}
                    alt="vehicle"
                    data-aos={fromCentre < 0 ? 'zoom-in-left' : fromCentre > 0 ? 'zoom-in-right' : 'zoom-in'}
                    data-aos-delay={400 + Math.abs(fromCentre) * 400}
                    data-aos-duration="1000"
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </div>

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
