import { useRef } from 'react';
import { legacy } from '../data/home.js';
import { Container, Widget, Heading, ThemeButton } from './Elementor.jsx';
import useSwiper from '../hooks/useSwiper.js';

export default function LegacySection() {
  const paginationRef = useRef(null);
  const nextRef = useRef(null);
  const prevRef = useRef(null);

  const [sliderRef] = useSwiper(() => ({
    loop: false,
    spaceBetween: 0,
    speed: 3000,
    effect: 'cube',
    grabCursor: true,
    autoplay: { delay: 4000, disableOnInteraction: false },
    navigation: { nextEl: nextRef.current, prevEl: prevRef.current },
    pagination: { el: paginationRef.current, clickable: true },
    cubeEffect: { shadow: true, slideShadows: true, shadowOffset: 20, shadowScale: 0.94 },
  }));

  return (
    <Container id="487c6142" className="legacysectionhome" parent>
      <Heading id="48e62d6c">Our Legacy</Heading>

      <Widget id="72df287" type="shortcode">
        <div className="elementor-shortcode">
          <section className="forcelegacy-section">
            <div ref={sliderRef} className="legacy-slider">
              <div className="swiper-wrapper">
                {legacy.map((item) => (
                  <div className="swiper-slide" key={item.year}>
                    <div className="legacy-slide-inner">
                      <img src={item.image} alt={item.year} />
                      <div className="our-legacy-content">
                        <h2>{item.year}</h2>
                        <p>{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div ref={paginationRef} className="swiper-pagination" />
              <div ref={nextRef} className="swiper-button-next" />
              <div ref={prevRef} className="swiper-button-prev" />
            </div>
          </section>
        </div>
      </Widget>

      <Widget id="54e596f" type="html">
        <ThemeButton href="/about" white>
          Learn More
        </ThemeButton>
      </Widget>
    </Container>
  );
}
