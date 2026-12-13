// Header, mega-menu tabs and mobile-menu links.
// Updated for Rukmani Auto dealership

import { dealership } from '../config/dealership.js';

export const brand = {
  logo: dealership.branding.logo,
  mobileLogo: dealership.branding.mobileLogoUrl,
  logoAlt: dealership.branding.logoAlt,
  /** Official Force Motors mark (after Rukmani Auto logo in the header). */
  forceLogo: '/images/force-logo.svg',
  forceLogoAlt: 'Force Motors',
  forceLogoHref: dealership.manufacturer.website,
  hamburgerIcon: '/images/icon-hamburger.svg',
  dealerIcon: '/images/icon-dealer.svg',
  home: '/',
};

/** Desktop mega menu opens on hover over this nav item. */
export const VEHICLES_MENU_ID = 'menu-item-vehicles';

export const mainMenu = [
  {
    "id": "menu-item-home",
    "label": "Home",
    "href": "/",
    "children": []
  },
  {
    "id": "menu-item-about",
    "label": "About Us",
    "href": "/about",
    "children": []
  },
  {
    "id": VEHICLES_MENU_ID,
    "label": "Explore Vehicles",
    "href": "/vehicles",
    "megaMenu": true,
    "children": []
  },
  {
    "id": "menu-item-service",
    "label": "Service",
    "href": "/service",
    "children": []
  }
];

export const rightMenu = [
  {
    "label": "Sales & Enquiry",
    "href": "/enquiry"
  },
  {
    "label": "Contact",
    "href": "/contact",
    "className": "findadealbtn"
  }
];

export const mobileExtraLinks = [
  {
    "label": "Book Test Drive",
    "href": "/book-test-drive"
  },
  {
    "label": "Service & Support",
    "href": "/service"
  },
  {
    "label": "Contact Us",
    "href": "/contact"
  },
  {
    "label": "Privacy Policy",
    "href": "/privacy-policy"
  },
  {
    "label": "Terms & Conditions",
    "href": "/terms-and-conditions"
  }
];

/** Left column in the desktop mega menu (ids must match catalogue keys in vehicles.js). */
export const categoryGroups = [
  {
    title: 'Commercial Vehicles',
    items: [
      { label: 'Traveller N', href: '/vehicles/traveller', id: 'traveller', newTab: false },
      { label: 'Urbania DX', href: '/vehicles/urbania', id: 'urbania', newTab: false },
      { label: 'Monobus', href: '/vehicles/monobus', id: 'monobus', newTab: false },
      { label: 'Trax', href: '/vehicles/trax-gama', id: 'trax', newTab: false },
      { label: 'Special Applications', href: '/vehicles', id: 'special-applications', newTab: false },
    ],
  },
  {
    title: 'Special Vehicles',
    items: [
      { label: 'Gurkha', href: '/enquiry?model=Gurkha', id: 'gurkha', newTab: false },
    ],
  },
  {
    title: 'Electric Vehicle',
    items: [
      { label: 'EV', href: '/vehicles', id: 'ev', newTab: false },
    ],
  },
];

