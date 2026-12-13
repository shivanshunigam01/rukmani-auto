import { useEffect, useState } from 'react';
import useInView from '../hooks/useInView.js';

/*
 * The original page was built with Elementor, and its stylesheet targets Elementor's
 * wrapper classes (including per-element ids like `elementor-element-3c71ff28`).
 * These helpers keep that markup so the existing CSS applies unchanged.
 */

const cx = (...parts) => parts.filter(Boolean).join(' ');

/**
 * Elementor's entrance animation: the element stays `elementor-invisible` until it scrolls
 * into view, then gets `animated <name>` after an optional delay (ms).
 */
export function useEntranceAnimation(animation, delay = 0) {
  const [ref, inView] = useInView();
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    if (!animation || !inView) return undefined;
    const timer = setTimeout(() => setPlayed(true), delay);
    return () => clearTimeout(timer);
  }, [animation, inView, delay]);

  if (!animation) return [ref, ''];
  return [ref, played ? `animated ${animation}` : 'elementor-invisible'];
}

/** A flex/grid container (`e-con`). `boxed` adds the inner `e-con-inner` wrapper. */
export function Container({ id, className, boxed = false, parent = false, grid = false, animation, children }) {
  const [ref, animClass] = useEntranceAnimation(animation);
  const classes = cx(
    'elementor-element',
    `elementor-element-${id}`,
    boxed ? null : 'e-con-full',
    className,
    grid ? 'e-grid' : 'e-flex',
    boxed ? 'e-con-boxed' : null,
    animClass,
    'e-con',
    parent ? 'e-parent e-lazyloaded' : 'e-child'
  );
  return (
    <div ref={ref} className={classes}>
      {boxed ? <div className="e-con-inner">{children}</div> : children}
    </div>
  );
}

/** A widget (`elementor-widget-<type>`) with its `elementor-widget-container`. */
export function Widget({ id, type, className, animation, delay, children }) {
  const [ref, animClass] = useEntranceAnimation(animation, delay);
  return (
    <div
      ref={ref}
      className={cx('elementor-element', `elementor-element-${id}`, className, animClass, 'elementor-widget', `elementor-widget-${type}`)}
    >
      <div className="elementor-widget-container">{children}</div>
    </div>
  );
}

/** Elementor heading widget. */
export function Heading({ id, tag: Tag = 'h2', className, animation, delay, children }) {
  return (
    <Widget id={id} type="heading" className={className} animation={animation} delay={delay}>
      <Tag className="elementor-heading-title elementor-size-default">{children}</Tag>
    </Widget>
  );
}

/** The site's pill button: <a class="forcethembtn"><span>label</span></a>. */
export function ThemeButton({ href, white = false, newTab = false, className, children }) {
  return (
    <a
      href={href}
      className={cx('forcethembtn', white && 'whtbtn', className)}
      {...(newTab ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      <span>{children}</span>
    </a>
  );
}
