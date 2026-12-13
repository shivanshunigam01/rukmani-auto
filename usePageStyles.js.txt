import { useLayoutEffect } from 'react';

/**
 * Gives a page its own copy of the original site's stylesheet for that page.
 *
 * While the page is shown, this:
 *  - adds `cssText` as a <style> at the end of <head>, after the app's global CSS, so it wins;
 *  - takes `removeBodyClasses` off <body> (e.g. the home page's "home") and adds `addBodyClasses`,
 *    because the WordPress CSS targets body classes.
 * Everything is undone when the page unmounts: only classes this hook actually added are
 * removed again, so classes shared with index.html (like "page") are left alone.
 */
export default function usePageStyles(cssText, { addBodyClasses = '', removeBodyClasses = '' } = {}) {
  useLayoutEffect(() => {
    const style = document.createElement('style');
    style.dataset.pageStyles = '';
    style.textContent = cssText;
    document.head.appendChild(style);

    const { classList } = document.body;
    const removed = removeBodyClasses.split(' ').filter((c) => c && classList.contains(c));
    classList.remove(...removed);
    const added = addBodyClasses.split(' ').filter((c) => c && !classList.contains(c));
    classList.add(...added);

    return () => {
      style.remove();
      classList.remove(...added);
      classList.add(...removed);
    };
  }, [cssText, addBodyClasses, removeBodyClasses]);
}
