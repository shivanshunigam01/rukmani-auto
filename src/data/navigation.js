// Header, mega-menu tabs and mobile-menu links.
// Updated for Rukmani Auto dealership

export const brand = {
  "logo": "/images/force-logo.svg",
  "mobileLogo": "/images/force-logo-mobile.webp",
  "hamburgerIcon": "/images/icon-hamburger.svg",
  "dealerIcon": "/images/icon-dealer.svg",
  "home": "/"
};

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
    "id": "menu-item-vehicles",
    "label": "Explore Vehicles",
    "href": "/vehicles",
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

export const categoryGroups = [
  {
    "title": "Our Vehicles",
    "items": [
      {
        "label": "Force Urbania",
        "href": "/vehicles/urbania",
        "id": "urbania",
        "newTab": false
      },
      {
        "label": "Force Traveller",
        "href": "/vehicles/traveller",
        "id": "traveller",
        "newTab": false
      },
      {
        "label": "Force Trax Gama",
        "href": "/vehicles/trax-gama",
        "id": "trax-gama",
        "newTab": false
      },
      {
        "label": "Force Trax Cruiser",
        "href": "/vehicles/trax-cruiser",
        "id": "trax-cruiser",
        "newTab": false
      },
      {
        "label": "Force Monobus",
        "href": "/vehicles/monobus",
        "id": "monobus",
        "newTab": false
      }
    ]
  },
  {
    "title": "Services",
    "items": [
      {
        "label": "Sales & Enquiry",
        "href": "/enquiry",
        "id": "enquiry",
        "newTab": false
      },
      {
        "label": "Book Test Drive",
        "href": "/book-test-drive",
        "id": "test-drive",
        "newTab": false
      },
      {
        "label": "Service & Support",
        "href": "/service",
        "id": "service",
        "newTab": false
      }
    ]
  }
];

