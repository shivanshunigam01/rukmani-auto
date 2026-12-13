import { useEffect, useRef } from 'react';
import { products } from '../data/home.js';
import { Container, Widget, ThemeButton } from './Elementor.jsx';
import useSwiper from '../hooks/useSwiper.js';

/**
 * "Find your Force": a text/vehicle slider (driven by its pagination) kept in step with
 * a fading background-image slider.
 */
export default function ProductsSlider() {
  const paginationRef = useRef(null);

  const [contentRef, contentSwiper] = useSwiper(() => ({
    spaceBetween: 33,
    loop: false,
    slidesPerView: 1,
    speed: 1500,
    allowTouchMove: false,
    pagination: { el: paginationRef.current, clickable: true },
  }));

  const [imageRef, imageSwiper] = useSwiper(() => ({
    loop: false,
    effect: 'fade',
  }));

  // Link the two sliders so moving one moves the other.
  useEffect(() => {
    contentSwiper.current.controller.control = imageSwiper.current;
    imageSwiper.current.controller.control = contentSwiper.current;
  }, [contentSwiper, imageSwiper]);

  return (
    <Container id="c650b1d" className="prod-sec" parent>
      <Widget id="576c655" type="shortcode">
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
