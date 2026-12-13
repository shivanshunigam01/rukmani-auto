// Footer links, login menu and floating contact buttons.
// Updated for Rukmani Auto dealership

import { dealership } from '../config/dealership.js';

export const footerLinks = {
  "company": [
    {
      "label": "About Rukmani Auto",
      "href": "/about",
      "newTab": false
    },
    {
      "label": "Explore Vehicles",
      "href": "/vehicles",
      "newTab": false
    },
    {
      "label": "Contact Us",
      "href": "/contact",
      "newTab": false
    },
    {
      "label": "Service & Support",
      "href": "/service",
      "newTab": false
    }
  ],
  "commercial": [
    {
      "label": "Force Urbania",
      "href": "/vehicles/urbania",
      "newTab": false
    },
    {
      "label": "Force Traveller",
      "href": "/vehicles/traveller",
      "newTab": false
    },
    {
      "label": "Force Monobus",
      "href": "/vehicles/monobus",
      "newTab": false
    },
    {
      "label": "Force Trax Gama",
      "href": "/vehicles/trax-gama",
      "newTab": false
    },
    {
      "label": "Force Trax Cruiser",
      "href": "/vehicles/trax-cruiser",
      "newTab": false
    }
  ],
  "special": [],
  "ev": [],
  "quick": [
    {
      "label": "Book Test Drive",
      "href": "/book-test-drive",
      "newTab": false
    },
    {
      "label": "Sales Enquiry",
      "href": "/enquiry",
      "newTab": false
    },
    {
      "label": "Get Directions",
      "href": "https://maps.google.com/?q=" + encodeURIComponent(dealership.location.fullAddress),
      "newTab": true
    },
    {
      "label": "WhatsApp Us",
      "href": dealership.social.whatsapp,
      "newTab": true
    },
    {
      "label": "Call Us",
      "href": "tel:" + dealership.contact.phoneFormatted,
      "newTab": false
    }
  ],
  "social": [
    {
      "className": "ftr-fb",
      "href": dealership.social.facebook
    },
    {
      "className": "ftr-insta",
      "href": dealership.social.instagram
    }
  ],
  "media": [],
  "legal": [
    {
      "label": "Privacy Policy",
      "href": "/privacy-policy",
      "newTab": false
    },
    {
      "label": "Terms & Conditions",
      "href": "/terms-and-conditions",
      "newTab": false
    }
  ]
};

export const footerBrand = {
  "logo": "/images/force-logo-footer.webp",
  "agencyLogo": "/images/agency-logo.webp",
  "agencyHref": "https://www.ikf.co.in/web-design-company-pune/",
  "tollFree": {
    "label": dealership.contact.phone,
    "href": `tel:${dealership.contact.phoneFormatted}`
  },
  "dealership": {
    "name": dealership.name,
    "address": dealership.location.fullAddress,
    "phone": dealership.contact.phone,
    "email": dealership.contact.email
  }
};

export const loginMenu = [];

export const floatingContacts = [
  {
    "href": "tel:" + dealership.contact.phoneFormatted,
    "icon": "/images/icon-phone.svg",
    "label": "Call Now"
  },
  {
    "href": "mailto:" + dealership.contact.email + "?Subject=Rukmani Auto - Enquiry From Website",
    "icon": "/images/icon-mail.svg",
    "label": "Email Us"
  },
  {
    "href": dealership.social.whatsapp,
    "icon": "/images/icon-whatsapp.svg",
    "label": "WhatsApp"
  }
];

