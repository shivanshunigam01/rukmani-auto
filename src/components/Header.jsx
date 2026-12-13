import { useRef, useState } from 'react';
import { brand, mainMenu, rightMenu } from '../data/navigation.js';
import MegaMenu from './MegaMenu.jsx';
import MobileMenu from './MobileMenu.jsx';

const VEHICLES_ITEM = 'menu-item-194';

function MenuList({ id, withIds = true, onVehiclesHover }) {
  return (
    <ul id={id} className="menu">
      {mainMenu.map((item) => {
        const hasChildren = item.children.length > 0;
        const isVehicles = item.id === VEHICLES_ITEM;
        return (
          <li
            key={item.id}
            id={withIds ? item.id : undefined}
            className={`menu-item menu-item-type-post_type menu-item-object-page${hasChildren ? ' menu-item-has-children' : ''} ${item.id}`}
          >
            <a href={item.href} {...(isVehicles && onVehiclesHover ? onVehiclesHover : {})}>
              {item.label}
            </a>
            {hasChildren && (
              <ul className="sub-menu">
                {item.children.map((child) => (
                  <li key={child.href} className="menu-item menu-item-type-post_type menu-item-object-page">
                    <a href={child.href}>{child.label}</a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function Header({ mobileMenuOpen, onMobileMenuChange }) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const closeTimer = useRef(null);

  // The mega menu stays open while the pointer is over either the "Vehicles" link or the menu itself.
  const hoverHandlers = {
    onMouseEnter: () => {
      clearTimeout(closeTimer.current);
      setMegaOpen(true);
    },
    onMouseLeave: () => {
      closeTimer.current = setTimeout(() => setMegaOpen(false), 80);
    },
  };

  return (
    <header id="site-header" className="site-header dynamic-header menu-dropdown-tablet">
      <div className="header-inner">
        <nav className="site-navigation show" aria-label="Main menu">
          <MenuList id="menu-mein-menu" onVehiclesHover={hoverHandlers} />
        </nav>

        <div className="site-branding show-logo">
          <div className="site-logo show">
            <a href={brand.home} className="custom-logo-link" rel="home" aria-current="page">
              <img width="94" height="61" src={brand.logo} className="custom-logo" alt="Force Motors Limited" />
            </a>
          </div>
        </div>

        <div className="right-menu">
          {rightMenu.map((link) => (
            <a key={link.href} href={link.href} className={link.className}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="mobhambgmenu" onClick={() => onMobileMenuChange(true)} role="button" aria-label="Open menu">
          <img src={brand.hamburgerIcon} alt="" />
        </div>
        <a href="/contact" className="mobdealerlink" aria-label="Contact us">
          <img src={brand.dealerIcon} alt="" />
        </a>

        <div className={`site-navigation-toggle-holder show${dropdownOpen ? ' elementor-active' : ''}`}>
          <button
            type="button"
            className="site-navigation-toggle"
            aria-label="Menu"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen((o) => !o)}
          >
            <span className="site-navigation-toggle-icon" aria-hidden="true" />
          </button>
        </div>
        <nav className="site-navigation-dropdown show" aria-label="Mobile menu" aria-hidden={!dropdownOpen} inert={dropdownOpen ? undefined : ''}>
          <MenuList id="menu-mein-menu-1" withIds={false} />
        </nav>
      </div>

      <MobileMenu open={mobileMenuOpen} onClose={() => onMobileMenuChange(false)} />
      <MegaMenu open={megaOpen} {...hoverHandlers} />
    </header>
  );
}
