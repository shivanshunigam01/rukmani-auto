import { Fragment, useEffect, useRef, useState } from 'react';
import { heroSlides, heroVideo } from '../data/home.js';
import { Container, Widget, ThemeButton } from './Elementor.jsx';
import useSwiper from '../hooks/useSwiper.js';

const INTERLEAVE_OFFSET = 0.5; // parallax: the background moves at half the slide's speed

function HeroVideo() {
  const videoRef = useRef(null);

  // Load the right clip for the screen size a second after the page loads, as the original did.
  useEffect(() => {
    const video = videoRef.current;
    video.muted = true; // must be set on the element for autoplay to be allowed
    const timer = setTimeout(() => {
      video.src = window.innerWidth > 767 ? heroVideo.desktop : heroVideo.mobile;
      video.play().catch(() => {});
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <video ref={videoRef} id="bnr-vid" preload="metadata" autoPlay loop muted playsInline poster={heroVideo.poster}>
      Your browser does not support the video tag.
    </video>
  );
}

export default function HeroSlider() {
  const paginationRef = useRef(null);
  const [captionIndex, setCaptionIndex] = useState(null);

  const [sliderRef] = useSwiper(() => ({
    loop: false,
    speed: 1000,
    grabCursor: true,
    watchSlidesProgress: true,
    pagination: { el: paginationRef.current, clickable: true },
    on: {
      // Slide the call-to-action button in once the slide has settled.
      slideChangeTransitionEnd(swiper) {
        setCaptionIndex(swiper.activeIndex);
      },
      progress(swiper) {
        swiper.slides.forEach((slide) => {
          const offset = slide.progress * swiper.width * INTERLEAVE_OFFSET;
          slide.querySelector('.slide-bgimg').style.transform = `translateX(${offset}px)`;
        });
      },
      touchStart(swiper) {
        swiper.slides.forEach((slide) => {
          slide.style.transition = '';
        });
      },
      setTransition(swiper, speed) {
        swiper.slides.forEach((slide) => {
          slide.style.transition = `${speed}ms`;
          slide.querySelector('.slide-bgimg').style.transition = `${speed}ms`;
        });
      },
    },
  }));

  return (
    <Container id="138a15a2" parent>
      <Widget id="3dc15650" type="html">
        <section className="forcehomeslider">
          <div ref={sliderRef} className="swiper-container main-slider">
            <div className="swiper-wrapper">
              {heroSlides.map((slide, i) => (
                <div key={slide.background} className={`swiper-slide${slide.video ? ' swiper-slide-video' : ''}`}>
                  <figure className="slide-bgimg" style={{ backgroundImage: `url("${slide.background}")` }}>
                    {slide.video && <HeroVideo />}
                    {slide.mobileImage && <img src={slide.mobileImage} className="mob-home-banner" alt="" />}
                  </figure>
                  {(slide.title || slide.cta) && (
                    <div className="content cust-container">
                      {slide.title && (
                        <h2 className="title">
                          {slide.title.map((line, n) => (
                            <Fragment key={n}>
                              {n > 0 && <br />}
                              {line}
                            </Fragment>
                          ))}
                        </h2>
                      )}
                      {slide.cta && (
                        <ThemeButton href={slide.cta.href} className={captionIndex === i ? 'show' : undefined}>
                          {slide.cta.label}
                        </ThemeButton>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div ref={paginationRef} className="swiper-pagination cust-container" />
        </section>
      </Widget>
    </Container>
  );
}
