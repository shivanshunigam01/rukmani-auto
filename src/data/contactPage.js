// Content for the Contact Rukmani Auto page (/contact).

import { dealership } from '../config/dealership.js';

const { contact: dealerContact, location: dealerLocation, social } = dealership;

const mapQuery = `Rukmani Auto, Dungripadar, NH-26, Kesinga Road, Bhawanipatna, ${dealerLocation.district}, ${dealerLocation.state} ${dealerLocation.postalCode}`;

export const contact = {
  phoneDisplay: dealerContact.phone,
  phoneHref: `tel:${dealerContact.phoneFormatted}`,
  email: dealerContact.email,
  whatsappNumber: dealerContact.phoneFormatted.replace(/\D/g, ''),
  whatsapp: social.whatsapp,
  address: dealerLocation.fullAddress,
  addressLines: [
    'AT-Dungripadar, NH-26, Kesinga Road,',
    'PO-Thuapadar, Bhawanipatna,',
    `${dealerLocation.district}, ${dealerLocation.state} – ${dealerLocation.postalCode}`,
  ],
  mapQuery,
};

export const banner = {
  desktop: '/images/contact-banner-desktop.webp',
  mobile: '/images/contact-banner-mobile.webp',
  copyLines: ['Connect With', 'Rukmani Auto.'],
  title: 'Contact Us',
};

export const intro = {
  heading: 'We’re here to help — sales, service & support',
  text: 'Reach out to Rukmani Auto for Force Motors vehicle sales, test drives, financing, genuine spare parts, and professional after-sales service. Our team serves Bhawanipatna, Kalahandi, and neighbouring districts across Odisha.',
};

export const cards = [
  { kind: 'phone', label: 'Call us', value: contact.phoneDisplay, href: contact.phoneHref, action: 'Call Now' },
  {
    kind: 'mail',
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}?subject=Rukmani%20Auto%20-%20Website%20Enquiry`,
    action: 'Send Email',
  },
  {
    kind: 'whatsapp',
    label: 'WhatsApp',
    value: 'Quick replies for sales & support',
    href: contact.whatsapp,
    action: 'Open Chat',
    newTab: true,
  },
  {
    kind: 'pin',
    label: 'Visit us',
    value: 'NH-26, Kesinga Road, Bhawanipatna',
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapQuery)}`,
    action: 'Get Directions',
    newTab: true,
  },
];

export const enquiry = {
  title: 'Send an Enquiry',
  subtitle: 'Fill in your details and our team will call you back.',
  image: '/images/about-dealership.webp',
  types: ['Sales enquiry', 'Test drive booking', 'Service', 'Spare parts', 'Other vehicle assistance'],
  vehicles: ['Force Urbania', 'Force Traveller', 'Force Trax Gama', 'Force Trax Cruiser', 'Force Monobus', 'Not sure yet'],
};

export const location = {
  title: 'Location',
  subtitle: 'Visit our showroom & service centre on NH-26, Kesinga Road.',
};