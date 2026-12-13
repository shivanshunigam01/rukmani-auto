import { useLayoutEffect } from 'react';

/**
 * Gives a page its own copy of the original site's stylesheet for that page.
 *
 * While the page is shown, this:
 *  - adds `cssText` as a <style> at the end of <head>, after the app's global CSS, so it wins;
 *  - takes `removeBodyClasses` off <body> (e.g. the home page's "home") and adds `addBodyClasses`,
 *    because the WordPress CSS targets body classes.
 * Everything is undone when the page unmounts.
 */
export default function usePageStyles(cssText, { addBodyClasses = '', removeBodyClasses = '' } = {}) {
  useLayoutEffect(() => {
    const style = document.createElement('style');
    style.dataset.pageStyles = '';
    style.textContent = cssText;
    document.head.appendChild(style);

    const add = addBodyClasses.split(' ').filter(Boolean);
    const remove = removeBodyClasses.split(' ').filter((c) => c && document.body.classList.contains(c));
    document.body.classList.remove(...remove);
    document.body.classList.add(...add);

    return () => {
      style.remove();
      document.body.classList.remove(...add);
      document.body.classList.add(...remove);
    };
  }, [cssText, addBodyClasses, removeBodyClasses]);
}