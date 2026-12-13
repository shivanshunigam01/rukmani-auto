import { useEffect, useRef } from 'react';
import Swiper, { Navigation, Pagination, Autoplay, EffectFade, EffectCube, Controller } from 'swiper';

Swiper.use([Navigation, Pagination, Autoplay, EffectFade, EffectCube, Controller]);

/**
 * Creates a Swiper (v6, the version the original site used) on the element in the returned ref.
 * `getOptions` runs inside the effect, so it can read other refs (navigation buttons, pagination).
 * Returns [containerRef, swiperRef].
 */
export default function useSwiper(getOptions) {
  const containerRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    const swiper = new Swiper(containerRef.current, getOptions());
    swiperRef.current = swiper;
    return () => {
      swiper.destroy(true, true);
      swiperRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [containerRef, swiperRef];
}
