// Centralised dealership configuration
// Single source of truth for Rukmani Auto dealership information

export const dealership = {
  name: 'Rukmani Auto',
  tagline: 'Authorised Force Motors Dealer',

  // Business information
  business: {
    fullName: 'Rukmani Auto – Authorised Force Motors Dealership',
    category: 'Automotive Dealership',
    description: 'Rukmani Auto is an authorised Force Motors dealership in Bhawanipatna, Kalahandi, Odisha. Explore Force Urbania, Traveller, Trax Gama, Trax Cruiser and Monobus. Contact us for vehicle sales, service, product enquiries and customer support.',
    establishedYear: new Date().getFullYear(),
  },

  // Location and address
  location: {
    city: 'Bhawanipatna',
    district: 'Kalahandi',
    state: 'Odisha',
    country: 'India',
    postalCode: '766002',
    fullAddress: 'AT-Dungripadar, NH-26, Kesinga Road, PO-Thuapadar, Bhawanipatna, Kalahandi, Odisha – 766002',
    latitude: null,
    longitude: null,
  },

  // Contact information
  contact: {
    phone: '+91 91246 28427',
    phoneFormatted: '+919124628427',
    email: 'sales@rukmaniauto.net',
    whatsapp: 'https://wa.me/919124628427',
  },

  // Social media
  social: {
    facebook: 'https://www.facebook.com/rukmaniautokalahandi',
    instagram: 'https://www.instagram.com/rukmaniautokalahandi',
    whatsapp: 'https://wa.me/919124628427',
  },

  // Website URLs
  website: {
    current: 'https://rukmani-motors.vercel.app',
    canonical: 'https://rukmani-motors.vercel.app',
  },

  // Brand and logos (Rukmani Auto only — no Force Motors logo assets)
  branding: {
    logo: '/images/rukmani-logo.png',
    logoFooter: '/images/rukmani-logo.png',
    mobileLogoUrl: '/images/rukmani-logo.png',
    faviconUrl: '/images/rukmani-logo.png',
    logoAlt: 'Rukmani Auto',
  },

  // Parent manufacturer (text references only)
  manufacturer: {
    name: 'Force Motors',
    website: 'https://www.forcemotors.com',
  },

  // Product lines - vehicles offered by this dealership
  products: {
    vehicles: [
      { name: 'Force Urbania', slug: 'urbania' },
      { name: 'Force Traveller', slug: 'traveller' },
      { name: 'Force Trax Gama', slug: 'trax-gama' },
      { name: 'Force Trax Cruiser', slug: 'trax-cruiser' },
      { name: 'Force Monobus', slug: 'monobus' },
    ],
  },
};

// Environment-based URL configuration
export const siteConfig = {
  baseUrl: import.meta.env.VITE_SITE_URL || 'https://rukmani-motors.vercel.app',
  isDevelopment: import.meta.env.MODE === 'development',
  isProduction: import.meta.env.MODE === 'production',

  // Route definitions
  routes: {
    home: '/',
    about: '/about',
    vehicles: '/vehicles',
    vehicleDetail: (slug) => `/vehicles/${slug}`,
    contact: '/contact',
    enquiry: '/enquiry',
    testDrive: '/book-test-drive',
    service: '/service',
    privacyPolicy: '/privacy-policy',
    termsConditions: '/terms-and-conditions',
  },
};

export default dealership;
