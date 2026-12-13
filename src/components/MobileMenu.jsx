import { useState } from 'react';
import { brand, mainMenu, mobileExtraLinks, categoryGroups } from '../data/navigation.js';
import { catalogue } from '../data/vehicles.js';
import VehicleGroups from './VehicleGroups.jsx';

const categories = categoryGroups.flatMap((group) => group.items);

/** Slide-in menu for tablet and mobile. */
export default function MobileMenu({ open, onClose }) {
  const [openSection, setOpenSection] = useState(null); // 'vehicles' | 'extra'
  // `id` is the category whose model panel is shown; `active` is false once the user taps its title to go back.
  const [model, setModel] = useState({ id: null, active: false });

  const sectionTab = (key, label) => (
    <div
      className={`mobmaintablink mobmenuhaschild${openSection === key ? ' activechildtab' : ''}`}
      onClick={() => setOpenSection(key)}
    >
      {label}
    </div>
  );

  return (
    <div className={`mobile-menu${open ? ' showmobmenu' : ''}`}>
      <div className="mobile-menu-inner">
        <div className="mob-menu-title mob-menu-title--dual">
          <div className="mob-menu-logos">
            <img src={brand.mobileLogo} alt={brand.logoAlt} />
            <img src={brand.forceLogo} alt={brand.forceLogoAlt} className="mob-force-logo" />
          </div>
          <div className="closemobmenu" onClick={onClose} role="button" aria-label="Close menu" />
        </div>

        <div className="firstlevel-menu">
          <div className="mob-menu-item">
            {sectionTab('vehicles', 'Vehicles')}
            <ul className={`secondlevel-menu${openSection === 'vehicles' ? ' activechildmenu' : ''}`} id="mob_vehiclesmenu">
              {mainMenu.filter(m => m.label === 'Explore Vehicles').flatMap(m => m.children).map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mob-menu-item">
            {sectionTab('extra', 'More')}
            <ul className={`secondlevel-menu${openSection === 'extra' ? ' activechildmenu' : ''}`} id="mob_extramenu">
              {mobileExtraLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mob-menu-item">
            <div className="mob-menu-categories">
              <ul className="secondlevel-menu activechildmenu">
                {categoryGroups.map((group) => (
                  <li key={group.title}>
                    <strong>{group.title}</strong>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item.id}>
                          <a href={item.href}>{item.label}</a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {mobileExtraLinks.map((link) => (
            <div className="mob-menu-item nochildmobmenu" key={link.label}>
              <a className="mobmaintablink" href={link.href}>
                {link.label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
