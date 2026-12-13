import { useEffect } from 'react';

/**
 * Puts `scroll-down` / `scroll-up` on <body> as the page scrolls.
 * The stylesheet uses these to hide the header on the way down and bring it back on the way up.
 */
export default function useScrollDirection() {
  useEffect(() => {
    const body = document.body;
    let lastScroll = 0;

    const onScroll = () => {
      const current = window.pageYOffset;
      if (current <= 0) {
        body.classList.remove('scroll-up');
        lastScroll = current;
        return;
      }
      if (current > lastScroll && !body.classList.contains('scroll-down')) {
        body.classList.remove('scroll-up');
        body.classList.add('scroll-down');
      } else if (current < lastScroll && body.classList.contains('scroll-down')) {
        body.classList.remove('scroll-down');
        body.classList.add('scroll-up');
      }
      lastScroll = current;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      body.classList.remove('scroll-up', 'scroll-down');
    };
  }, []);
}
