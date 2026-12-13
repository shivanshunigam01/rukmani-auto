import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AOS from 'aos';

/** Scroll to top and refresh AOS on each client-side route change; clear stray body scroll classes. */
export default function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.classList.remove('scroll-up', 'scroll-down', 'unscroll');
    document.documentElement.classList.remove('unscroll');
    AOS.refreshHard();
  }, [pathname]);

  return null;
}