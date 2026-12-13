import { useRef, useState } from 'react';
import { brandVideo, expertise } from '../data/home.js';
import { Container, Widget, Heading } from './Elementor.jsx';
import VideoLightbox from './VideoLightbox.jsx';
import useSwiper from '../hooks/useSwiper.js';

function PlayIcon() {
  return (
    <svg aria-hidden="true" className="e-font-icon-svg e-eicon-play" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
      <path d="M838 162C746 71 633 25 500 25 371 25 258 71 163 162 71 254 25 367 25 500 25 633 71 746 163 837 254 929 367 979 500 979 633 979 746 933 838 837 929 746 975 633 975 500 975 367 929 254 838 162M808 192C892 279 933 379 933 500 933 621 892 725 808 808 725 892 621 938 500 938 379 938 279 896 196 808 113 725 67 621 67 500 67 379 108 279 196 192 279 108 383 62 500 62 621 62 721 108 808 192M438 392V642L642 517 438 392Z" />
    </svg>
  );
}

function ExpertiseSlider() {
  const nextRef = useRef(null);
  const prevRef = useRef(null);

  const [sliderRef] = useSwiper(() => ({
    speed: 700,
    loop: false,
    slidesPerView: 4,
    spaceBetween: 40,
    navigation: { nextEl: nextRef.current, prevEl: prevRef.current },
    autoplay: { delay: 3000, disableOnInteraction: false },
    breakpoints: {
      360: { spaceBetween: 20, slidesPerView: 1 },
      768: { spaceBetween: 20, slidesPerView: 3 },
      1280: { slidesPerView: 4 },
    },
  }));

  return (
    <div className="expertise-section">
      <div ref={sliderRef} className="expertise-slider">
        <div className="swiper-wrapper">
          {expertise.map((item) => (
            <div className="swiper-slide" key={item.title}>
              <a
                href={item.href}
                className="boxwrap"
                data-aos="fade-up"
                data-aos-anchor-placement="top-center"
                data-aos-delay={item.delay}
                data-aos-offset="0"
                data-aos-easing={item.easing}
                data-aos-duration="500"
              >
                <div className="forcehovcard">
                  <img src={item.image} alt="" />
                  <h4>{item.title}</h4>
                </div>
              </a>
            </div>
          ))}
        </div>
        <div ref={nextRef} className="swiper-button-next" />
        <div ref={prevRef} className="swiper-button-prev" />
      </div>
    </div>
  );
}

export default function ExpertiseSection() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <Container id="6eaec515" className="experties-invest-sec" boxed parent>
      <Container id="260e5930" className="homevidsec topleftshape">
        <Widget id="7b66948" type="html" className="vidsectitle">
          <h2>
            A <span>FORCE</span> to Reckon With
          </h2>
        </Widget>
        <Widget id="68d0a91" type="video">
          <div className="elementor-wrapper elementor-open-lightbox">
            <div
              className="elementor-custom-embed-image-overlay"
              onClick={() => setVideoOpen(true)}
              style={{ cursor: 'pointer' }}
            >
              <img src={brandVideo.thumbnail} alt="" className="attachment-full size-full" width="1272" height="562" />
              <div className="elementor-custom-embed-play" role="button" aria-label="Play Video" tabIndex={0}>
                <PlayIcon />
              </div>
            </div>
          </div>
        </Widget>
      </Container>

      <Container id="eccfb98" className="nsebse">
        <Heading id="1368b00" animation="fadeInDown">
          Our Expertise
        </Heading>
        <Widget id="6a4ea98" type="shortcode">
          <div className="elementor-shortcode">
            <ExpertiseSlider />
          </div>
        </Widget>
      </Container>

      {videoOpen && <VideoLightbox youtubeId={brandVideo.youtubeId} onClose={() => setVideoOpen(false)} />}
    </Container>
  );
}
