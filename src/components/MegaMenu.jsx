import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { categoryGroups } from '../data/navigation.js';
import { catalogue } from '../data/vehicles.js';
import VehicleGroups from './VehicleGroups.jsx';

const defaultCategory = categoryGroups[0]?.items[0]?.id ?? 'traveller';

/** Desktop "Explore Vehicles" mega menu: category tabs on the left, models on the right. */
const MegaMenu = forwardRef(function MegaMenu({ open, onMouseEnter, onMouseLeave }, ref) {
  const [activeCategory, setActiveCategory] = useState(defaultCategory);
  const wrapRef = useRef(null);
  const productPanelRef = useRef(null);

  useImperativeHandle(ref, () => wrapRef.current);

  useEffect(() => {
    if (open) setActiveCategory(defaultCategory);
  }, [open]);

  /** Keep wheel / trackpad scroll inside the product grid; do not chain to the page behind. */
  const onWheel = (e) => {
    if (!open) return;

    const panel = productPanelRef.current;
    if (!panel) {
      e.preventDefault();
      return;
    }

    const scrollable = panel.scrollHeight > panel.clientHeight + 1;

    if (!panel.contains(e.target)) {
      e.preventDefault();
      if (scrollable) panel.scrollTop += e.deltaY;
      return;
    }

    if (!scrollable) {
      e.preventDefault();
      return;
    }

    const { scrollTop, scrollHeight, clientHeight } = panel;
    const maxScroll = scrollHeight - clientHeight;
    const goingUp = e.deltaY < 0;
    const goingDown = e.deltaY > 0;

    if ((scrollTop <= 0 && goingUp) || (scrollTop >= maxScroll - 1 && goingDown)) {
      e.preventDefault();
    }
  };

  return (
    <div
      ref={wrapRef}
      className={`mega-menu-wrap${open ? '' : ' hidemenu'}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onWheel={onWheel}
      aria-hidden={!open}
    >
      <div className="ast-container">
        <div className="mega-menu-row">
          <div className="mega-menu-tabs">
            {categoryGroups.map((group) => (
              <div className="categorywrap" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li className="cattabs" key={item.id}>
                      <a
                        href={item.href}
                        className={item.id === activeCategory ? 'activecattab' : undefined}
                        onMouseEnter={() => setActiveCategory(item.id)}
                        {...(item.newTab ? { target: '_blank', rel: 'noreferrer' } : {})}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mega-menu-links" ref={productPanelRef}>
            {Object.entries(catalogue).map(([id, groups]) => (
              <div key={id} id={`catname_${id}`} className={`mm-container${id === activeCategory ? ' active' : ' hidediv'}`}>
                <ul className="menu-firstlevel-post">
                  <VehicleGroups groups={groups} />
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

export default MegaMenu;
