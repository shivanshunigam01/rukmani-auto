import { useEffect } from 'react';

/** Adds `className` to <body> while `active` is true. */
export default function useBodyClass(className, active = true) {
  useEffect(() => {
    if (!active) return undefined;
    document.body.classList.add(className);
    return () => document.body.classList.remove(className);
  }, [className, active]);
}
