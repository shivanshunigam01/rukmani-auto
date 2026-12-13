import { Fragment, useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import pageCss from '../styles/vehicles-page.css?inline';
import usePageStyles from '../hooks/usePageStyles.js';
import useSwiper from '../hooks/useSwiper.js';
import useScrollDirection from '../hooks/useScrollDirection.js';
import useBodyClass from '../hooks/useBodyClass.js';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingContact from '../components/FloatingContact.jsx';
import EnquiryPopup from '../components/EnquiryPopup.jsx';
import { Container, Widget, Heading, ThemeButton } from '../components/Elementor.jsx';
import { VEHICLES_MENU_ID } from '../data/navigation.js';
import { products, vehicleStrip } from '../data/home.js';
import { banner, overview, merchandise, dealer } from '../data/vehiclesPage.js';

/*
 * Vehicles page (/vehicles).
 * Self-contained like TravellerPage: it renders the app's own Header, Footer and popups
 * around its content. The Elementor ids (e.g. "aceb03d") are kept because this page's
 * stylesheet targets them.
 */

/** "Find your Force": same as the home page slider, but with this page's Elementor ids. */
function FindYourForce() {
  const paginationRef = useRef(null);
  const [contentRef, contentSwiper] = useSwiper(() => ({
    spaceBetween: 33,
    loop: false,
    slidesPerView: 1,
    speed: 1500,
    allowTouchMove: false,
    pagination: { el: paginationRef.current, clickable: true },
  }));
  const [imageRef, imageSwiper] = useSwiper(() => ({ loop: false, effect: 'fade' }));

  useEffect(() => {
    contentSwiper.current.controller.control = imageSwiper.current;
    imageSwiper.current.controller.control = contentSwiper.current;
  }, [contentSwiper, imageSwiper]);

  return (
    <Container id="2ac3adc" className="prod-sec" parent>
      <Widget id="2c17285" type="shortcode">
        <div className="elementor-shortcode">
          <div className="products-slider-wrap">
            <div className="prod-head">
              <div className="cust-container">
                <h2>
                  Find your <span>Force</span>
                </h2>
              </div>
            </div>
            <div ref={contentRef} className="swiper-content swiper-container">
              <div className="swiper-wrapper">
                {products.map((product) => (
                  <div className="swiper-slide" key={product.name}>
                    <div className="prod-info-wrap cust-container">
                      <div className="prod-info">
                        <h4>{product.name}</h4>
                        <p>{product.description}</p>
                        <ThemeButton href={product.href} white newTab={product.newTab}>
                          Read More
                        </ThemeButton>
                        <span className="vehicle-name">{product.name}</span>
                      </div>
                      <div className="prod-img">
                        <img src={product.image} alt={product.name} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="custpagination">
                <div ref={paginationRef} className="swiper-pagination" />
              </div>
            </div>
            <div className="image-slider-wrapper">
              <div ref={imageRef} className="image-slider">
                <div className="swiper-wrapper">
                  {products.map((product) => (
                    <div className="swiper-slide" key={product.name}>
                      <img src={product.backdrop} alt={product.name} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Widget>
    </Container>
  );
}

export default function VehiclesPage() {
  usePageStyles(pageCss, {
    addBodyClasses: 'page page-id-125 elementor-page elementor-page-125',
    removeBodyClasses: 'home page-id-2 elementor-page-2',
  });

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  useScrollDirection();
  useBodyClass('unscroll', enquiryOpen || mobileMenuOpen || megaMenuOpen);

  useEffect(() => {
    document.title = 'Vehicles - Force Motors Limited';
    AOS.init();

    const items = document.querySelectorAll(`.${VEHICLES_MENU_ID}`);
    items.forEach((li) => li.classList.add('current-menu-item'));
    return () => items.forEach((li) => li.classList.remove('current-menu-item'));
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
          <img src={banner.desktop} className="desktop_banner" alt="" width={1024} height={524} decoding="async" />
          <img src={banner.mobile} className="mobile_banner" alt="" width={714} height={1024} decoding="async" />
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

      <main id="content" className="site-main page type-page status-publish hentry">
        <div className="page-content">
          <div className="elementor elementor-125">
            <Container id="aceb03d" className="pageoverview" boxed parent>
              <Container id="0b5b7fb">
                <Heading id="633a6b8" tag="div">
                  {overview.heading}
                </Heading>
                <Widget id="22cd1c9" type="text-editor">
                  <p style={{ color: '#ffffff' }}>{overview.text}</p>
                </Widget>
              </Container>
            </Container>

            <FindYourForce />

            <Container id="7b40916" boxed parent>
              <Container id="3282c33" className="merchantshape">
                <Widget id="2e7dcba" type="image" className="elementor-hidden-desktop elementor-hidden-laptop">
                  <img src={merchandise.image} alt="" className="attachment-full size-full" width="525" height="419" />
                </Widget>
              </Container>
              <Container id="76cd4a4">
                <Heading id="a0daadf" animation="fadeInDown">
                  {merchandise.title}
                </Heading>
                <Heading id="d0d0368" tag="div" animation="fadeInDown">
                  {merchandise.subtitle}
                </Heading>
                <Widget id="678c01d" type="text-editor">
                  <p>{merchandise.text}</p>
                </Widget>
                <Widget id="72c27dc" type="html">
                  <ThemeButton href={merchandise.href} className="bluebtn">
                    Read More
                  </ThemeButton>
                </Widget>
              </Container>
            </Container>

            <Container id="ec3174f" className="home-about-sec" boxed parent>
              <Heading id="e1d722d" animation="fadeInDown">
                {dealer.title}
              </Heading>
              <Widget id="223f839" type="text-editor" className="elementor-widget__width-initial" animation="fadeInUp" delay={500}>
                {dealer.text}
              </Widget>
              <Widget id="993efd6" type="html" animation="fadeInUp" delay={1500}>
                <ThemeButton href={dealer.href} className="vehicle-dlr">
                  Find a Dealer
                </ThemeButton>{' '}
                <ThemeButton href={dealer.href}>Explore Services</ThemeButton>
              </Widget>
              <Widget id="0266577" type="html">
                <img src={vehicleStrip.mobile} className="mob-vehicle-strip" alt="" />
                <ul className="abt-vehicle-list" style={{ maxWidth: 1130, margin: '0 auto' }}>
                  {vehicleStrip.items.map((item) => (
                    <li key={item.image}>
                      <img src={item.image} alt="vehicle" data-aos={item.aos} data-aos-delay={item.delay} data-aos-duration="1000" />
                    </li>
                  ))}
                </ul>
              </Widget>
            </Container>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingContact />
      <EnquiryPopup open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </>
  );
}