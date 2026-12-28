export interface PhoneContact {
  display: string;
  e164: string;
  label: string;
}

export const BUSINESS_CONFIG = {
  companyName: 'Kwality Publications',
  establishedYear: 2009,
  tagline: 'Empowering Education. Inspiring Young Minds.',
  secondaryPositioning: 'One Publisher. Complete School Solution.',
  siteUrl: 'https://www.kwalitypublication.com',
  email: 'kwalitypublications@gmail.com',

  address: {
    line1: '254, GF, Vishwakarma Industrial Estate,',
    line2: 'Panchli Khurd, Baghpat Road,',
    cityStatePin: 'Meerut – 250002, Uttar Pradesh, India.',
    fullSingleLine:
      '254, GF, Vishwakarma Industrial Estate, Panchli Khurd, Baghpat Road, Meerut – 250002, Uttar Pradesh, India',
  },

  /**
   * Central WhatsApp enquiry destination.
   * Update primaryWhatsAppE164 here to route all website & form WhatsApp enquiries.
   */
  whatsapp: {
    primaryE164: '+919012324445',
    primaryDigits: '919012324445',
    primaryDisplay: '+91 90123 24445',
    secondaryDealershipE164: '+919927600607',
    secondaryDealershipDigits: '919927600607',
  },

  generalPhones: [
    { display: '9837473525', e164: '+919837473525', label: 'Office Phone 1' },
    { display: '9639345678', e164: '+919639345678', label: 'Office Phone 2' },
  ] satisfies PhoneContact[],

  dealershipPhones: [
    { display: '9012324445', e164: '+919012324445', label: 'Dealership Enquiry 1' },
    { display: '9927600607', e164: '+919927600607', label: 'Dealership Enquiry 2' },
  ] satisfies PhoneContact[],

  social: {
    facebook: 'https://www.facebook.com/share/1cN5DAu857/',
    instagram: 'https://www.instagram.com/kwalitypublications?jplx=MTJxa2YxdDBnZnE1OQ==',
    justdial: 'https://jsdl.in/DT-99AUMIQUMYU',
    youtube: 'https://www.youtube.com/channel/UC7EI5xqKqiy9oUZ7pv_jXHg',
  },

  /**
   * Configurable Google Review URL.
   * Opens the Google Business review dialog (#lrd=...,3) supplied by the business owner;
   * can also be swapped for a short g.page/r/.../review URL from Google Business Profile.
   */
  reviews: {
    googleReviewUrl:
      'https://www.google.com/search?sca_esv=93f2ffb6f3a235cf&sxsrf=AKL5yDhbOu5J5UaBY2B-ZWkpefwmOynyEQ:1796188696126&q=kwality+publications+reviews&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c7S973NEpgGgUXWLhms4zRN_Hno-k1KEQsaxnNVQbE7r6f8kyoDBoAagS7nFfYLIdCYKXMbRfF-XFiCTqxj2B2IVGBryD_2Ax0x_scJnovHhJjjnMg%3D%3D&sa=X&ved=2ahUKEwiykrqp_LOYAxVNSmwGHRSyBFsQyNoBKAB6BAgtEAA&ictx=1&biw=1280&bih=665&dpr=1.5#lrd=0x390c6443e6e57613:0xcd5af0eebca06971,3,,,,',
    justdialUrl: 'https://jsdl.in/DT-99AUMIQUMYU',
  },

  maps: {
    embedUrl:
      'https://www.google.com/maps?q=254%2C+GF+Vishwakarma+Industrial+Estate%2C+Panchli+Khurd%2C+Baghpat+Road%2C+Meerut+250002%2C+Uttar+Pradesh%2C+India&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=254%2C+GF+Vishwakarma+Industrial+Estate%2C+Panchli+Khurd%2C+Baghpat+Road%2C+Meerut+250002%2C+Uttar+Pradesh%2C+India',
    openInMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=254%2C+GF+Vishwakarma+Industrial+Estate%2C+Panchli+Khurd%2C+Baghpat+Road%2C+Meerut+250002%2C+Uttar+Pradesh%2C+India',
  },

  assets: {
    logo: '/assets/logo-emblem.png',
    logoFull: '/assets/logo-transparent.png',
    logoSquare: '/assets/logo-square.png',
    heroDesktop: '/assets/hero-desktop-kids.png',
    heroMobile: '/assets/hero-mobile-kids.png',
  },
} as const;

export function isGoogleReviewConfigured(): boolean {
  const url = BUSINESS_CONFIG.reviews.googleReviewUrl.trim();
  return url.length > 0 && url !== '[GOOGLE_REVIEW_LINK_TO_BE_ADDED]' && /^https?:\/\//i.test(url);
}
