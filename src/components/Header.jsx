import { useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { brand, mainMenu, rightMenu, VEHICLES_MENU_ID } from '../data/navigation.js';
import MegaMenu from './MegaMenu.jsx';
import MobileMenu from './MobileMenu.jsx';

export default function Header({
  mobileMenuOpen,
  onMobileMenuChange,
  megaMenuOpen,
  onMegaMenuOpenChange,
}) {
  function MenuList({ id, withIds = true, onVehiclesHover, onOtherItemHover, vehiclesItemRef }) {
    return (
      <ul id={id} className="menu">
        {mainMenu.map((item) => {
          const hasChildren = item.children.length > 0;
          const isVehiclesMega = item.id === VEHICLES_MENU_ID || item.megaMenu;
          let hoverProps = {};
          if (isVehiclesMega && onVehiclesHover) hoverProps = onVehiclesHover;
          else if (!isVehiclesMega && onOtherItemHover) hoverProps = { onMouseEnter: onOtherItemHover };
          return (
            <li
              key={item.id}
              ref={isVehiclesMega ? vehiclesItemRef : undefined}
              id={withIds ? item.id : undefined}
              className={`menu-item menu-item-type-post_type menu-item-object-page${hasChildren || isVehiclesMega ? ' menu-item-has-children' : ''} ${item.id}`}
              {...hoverProps}
            >
              <a href={item.href}>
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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const closeTimer = useRef(null);
  const megaMenuRef = useRef(null);
  const vehiclesItemRef = useRef(null);

  const location = useLocation();

  const setMegaOpen = (open) => {
    onMegaMenuOpenChange?.(open);
  };

  const isMegaHoverTarget = (node) => {
    if (!node || !(node instanceof Node)) return false;
    return Boolean(vehiclesItemRef.current?.contains(node) || megaMenuRef.current?.contains(node));
  };

  const scheduleMegaClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 200);
  };

  const openMegaMenu = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };

  const closeMegaMenu = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(false);
  };

  const vehiclesHoverHandlers = {
    onMouseEnter: openMegaMenu,
    onMouseLeave: (e) => {
      if (isMegaHoverTarget(e.relatedTarget)) return;
      scheduleMegaClose();
    },
  };

  const megaPanelHoverHandlers = {
    onMouseEnter: openMegaMenu,
    onMouseLeave: (e) => {
      if (isMegaHoverTarget(e.relatedTarget)) return;
      scheduleMegaClose();
    },
  };

  const onHeaderMouseLeave = (e) => {
    const next = e.relatedTarget;
    if (next && e.currentTarget.contains(next)) return;
    clearTimeout(closeTimer.current);
    setMegaOpen(false);
  };

  return (
    <header
      id="site-header"
      className="site-header dynamic-header menu-dropdown-tablet"
      onMouseLeave={onHeaderMouseLeave}
    >
      <div className="header-inner header-inner--balanced">
        <div className="header-slot header-slot--left site-branding show-logo header-brand-cluster">
          <div className="site-logo show">
            <a
              href={brand.home}
              className="custom-logo-link header-logo-dealer"
              rel="home"
              {...(location.pathname === '/' ? { 'aria-current': 'page' } : {})}
            >
              <img width="94" height="61" src={brand.logo} className="custom-logo" alt={brand.logoAlt} />
            </a>
          </div>
        </div>

        <div className="header-slot header-slot--center header-nav-cluster">
          <nav className="site-navigation show" aria-label="Main menu">
            <MenuList
              id="menu-mein-menu"
              onVehiclesHover={vehiclesHoverHandlers}
              onOtherItemHover={closeMegaMenu}
              vehiclesItemRef={vehiclesItemRef}
            />
          </nav>
          <div className="right-menu">
            {rightMenu.map((link) => (
              <a key={link.href} href={link.href} className={link.className}>
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="header-slot header-slot--right">
          <a
            href={brand.forceLogoHref}
            className="custom-logo-link header-logo-force header-logo-force--nav"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={brand.forceLogoAlt}
          >
            <img width="94" height="61" src={brand.forceLogo} className="custom-logo force-motors-logo" alt="" />
          </a>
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
      <MegaMenu ref={megaMenuRef} open={Boolean(megaMenuOpen)} {...megaPanelHoverHandlers} />
    </header>
  );
}
