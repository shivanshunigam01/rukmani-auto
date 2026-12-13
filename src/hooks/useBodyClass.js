import { useEffect } from 'react';

/** Adds `className` to <html> and <body> while `active` is true. */
export default function useBodyClass(className, active = true) {
  useEffect(() => {
    if (!active) return undefined;
    const { documentElement: html, body } = document;
    html.classList.add(className);
    body.classList.add(className);
    return () => {
      html.classList.remove(className);
      body.classList.remove(className);
    };
  }, [className, active]);
}
