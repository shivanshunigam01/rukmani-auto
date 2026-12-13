import { useEffect, useState } from 'react';
import useInView from '../hooks/useInView.js';

/** Elementor-style counter: counts up from 0 to `to` once it scrolls into view. */
export default function Counter({ title, to, suffix = '', duration = 2000 }) {
  const [ref, inView] = useInView();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out
      setValue(Math.round(eased * to));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);

  return (
    <div className="elementor-counter" ref={ref}>
      <div className="elementor-counter-title">{title}</div>
      <div className="elementor-counter-number-wrapper">
        <span className="elementor-counter-number-prefix" />
        <span className="elementor-counter-number">{value}</span>
        <span className="elementor-counter-number-suffix">{suffix}</span>
      </div>
    </div>
  );
}
