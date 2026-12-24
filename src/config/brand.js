/**
 * TAMO BRAND CONFIGURATION
 * Social links, contact details and brand metadata live here.
 */

export const BRAND_CONFIG = {
  // Digits only, with country code (e.g. '258841234567'). Leave '' until a real number exists:
  // while empty, checkout and contact fall back to email so no order is lost.
  whatsappNumber: '',

  email: 'tamoatelier.mz@gmail.com',

  socials: {
    instagram: 'https://instagram.com/tamoatelier',
    facebook: 'https://facebook.com/tamoatelier',
    tiktok: 'https://tiktok.com/@tamoatelier'
  },

  currency: 'MZN'
};

export const hasWhatsApp = /^\d{8,15}$/.test(BRAND_CONFIG.whatsappNumber);
export const contactHref = hasWhatsApp
  ? `https://wa.me/${BRAND_CONFIG.whatsappNumber}`
  : `mailto:${BRAND_CONFIG.email}`;
