// Content for the Service & Customer Support page (/service).

export const contact = {
  phoneDisplay: '+91 91246 28427',
  phoneHref: 'tel:+919124628427',
  email: 'sales@rukmaniauto.net',
  whatsappNumber: '919124628427',
  whatsapp: 'https://wa.me/919124628427',
  addressLines: ['AT-Dungripadar, NH-26, Kesinga Road,', 'PO-Thuapadar, Bhawanipatna,', 'Kalahandi, Odisha – 766002'],
};

export const banner = {
  desktop: '/images/service-banner-desktop.webp',
  mobile: '/images/service-banner-mobile.webp',
  // Optional: put your own workshop video in public/videos/ and set e.g. '/videos/service.mp4'.
  // It plays muted on loop behind the banner text (desktop only); the image is used as its poster.
  video: '',
  copyLines: ['Service that keeps', 'you moving.'],
  title: 'Service & Customer Support',
};

export const intro = {
  heading: 'Professional After-Sales Service',
  text: 'At Rukmani Auto, we provide comprehensive after-sales service and support for your Force Motors vehicle. Our trained technicians ensure your vehicle runs smoothly and efficiently.',
};

// `icon` picks an icon in ServicePage.jsx. `title` is also used as the service type in the booking form.
export const services = {
  title: 'Our Services Include',
  subtitle: 'Everything your Force Motors vehicle needs, under one roof.',
  items: [
    { icon: 'maintenance', title: 'Regular Maintenance', text: 'Scheduled servicing and tune-ups' },
    { icon: 'repair', title: 'Repairs', text: 'Expert repair services for all mechanical and electrical issues' },
    { icon: 'parts', title: 'Genuine Spare Parts', text: 'Original Force Motors spare parts and components' },
    { icon: 'shield', title: 'Warranty Support', text: 'Comprehensive warranty coverage and claims assistance' },
    { icon: 'roadside', title: 'Roadside Assistance', text: 'Emergency support and towing services' },
    { icon: 'inspection', title: 'Vehicle Inspection', text: 'Pre-purchase and periodic vehicle inspections' },
    { icon: 'custom', title: 'Customization', text: 'Vehicle modifications and customizations' },
  ],
};

export const whyChoose = {
  title: 'Why Choose Our Service Center',
  image: '/images/service-workshop.webp',
  items: [
    'Authorized Force Motors service center',
    'Trained and certified technicians',
    'Latest diagnostic equipment',
    'Genuine spare parts guaranteed',
    'Quick turnaround time',
    'Competitive pricing',
    'Professional customer care',
  ],
};

export const booking = {
  title: 'Schedule Service',
  subtitle: 'Book your vehicle’s service appointment now:',
  steps: [
    { title: 'Book online', text: 'Fill in the form with your vehicle and preferred date.' },
    { title: 'We confirm', text: 'Our service team calls you to confirm the slot.' },
    { title: 'Drop your vehicle', text: 'Bring your vehicle to our service centre on NH-26.' },
  ],
  vehicles: [
    'Traveller N', 'Traveller N School Bus', 'Traveller N Ambulance', 'Traveller N Delivery Van',
    'Urbania', 'Trax Cruiser', 'Trax Gama', 'Trax Toofan', 'Monobus', 'Gurkha', 'Other Force vehicle',
  ],
  slots: ['Morning', 'Afternoon', 'Evening'],
};

export const roadside = {
  title: 'Breakdown or need roadside help?',
  text: 'Call us and our team will arrange emergency support or towing.',
};
