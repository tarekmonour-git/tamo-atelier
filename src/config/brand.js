/**
 * TAMO BRAND CONFIGURATION
 *
 * Centralized place for social links, contact numbers, and brand metadata.
 * Update these values to reflect live business info.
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

  location: 'MAPUTO // MOZAMBIQUE',

  studioHours: {
    en: 'Mon–Sat 09:00–18:00',
    pt: 'Seg–Sáb 09:00–18:00'
  }
};

export const hasWhatsApp = /^\d{8,15}$/.test(BRAND_CONFIG.whatsappNumber);
export const contactHref = hasWhatsApp
  ? `https://wa.me/${BRAND_CONFIG.whatsappNumber}`
  : `mailto:${BRAND_CONFIG.email}`;
