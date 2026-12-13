import { useState } from 'react';
import { categoryGroups } from '../data/navigation.js';
import { catalogue } from '../data/vehicles.js';
import VehicleGroups from './VehicleGroups.jsx';

const firstCategory = categoryGroups[0].items[0].id;

/** Desktop "Vehicles" mega menu: category tabs on the left, models of the hovered category on the right. */
export default function MegaMenu({ open, onMouseEnter, onMouseLeave }) {
  const [activeCategory, setActiveCategory] = useState(firstCategory);

  return (
    <div className={`mega-menu-wrap${open ? '' : ' hidemenu'}`} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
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

          <div className="mega-menu-links">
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
}
