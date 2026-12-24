/**
 * TAMO catalog — Collection 001.
 * Prices are drafts in MZN: confirm against landed cost before launch.
 * `garment` picks the drawn silhouette in components/Garment.jsx until real photos exist;
 * add `photos: ['/assets/products/…jpg']` to a product to show photos instead.
 */

export const COLORWAYS = {
  noite: { hex: '#25232F', name: { pt: 'Noite', en: 'Night' } },
  areia: { hex: '#CDBFA6', name: { pt: 'Areia', en: 'Sand' } },
  jacaranda: { hex: '#7A6A9C', name: { pt: 'Jacarandá', en: 'Jacaranda' } },
  oliva: { hex: '#646B52', name: { pt: 'Oliva', en: 'Olive' } },
  cal: { hex: '#F1EFEA', name: { pt: 'Cal', en: 'Lime white' } },
  baia: { hex: '#3E5566', name: { pt: 'Baía', en: 'Bay' } },
};

export const CATEGORIES = [
  { id: 'all', pt: 'Tudo', en: 'All' },
  { id: 'polos', pt: 'Polos', en: 'Polos' },
  { id: 'tees', pt: 'T-shirts', en: 'T-shirts' },
  { id: 'trousers', pt: 'Calças', en: 'Trousers' },
  { id: 'sets', pt: 'Conjuntos', en: 'Sets' },
];

export const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export const PRODUCTS = [
  {
    id: 'polo-pique',
    category: 'polos',
    garment: 'polo',
    price: 3200,
    colors: ['noite', 'cal', 'jacaranda'],
    name: { pt: 'Polo Piqué Atelier', en: 'Atelier Piqué Polo' },
    desc: {
      pt: 'Malha piqué de algodão que respira no calor. Gola firme, três botões, corte direito.',
      en: 'Breathable cotton piqué for hot days. A firm collar, three buttons, a straight cut.',
    },
  },
  {
    id: 'polo-knit',
    category: 'polos',
    garment: 'polo',
    price: 3400,
    colors: ['areia', 'baia', 'noite'],
    name: { pt: 'Polo de Malha Texturada', en: 'Textured Knit Polo' },
    desc: {
      pt: 'Malha com relevo e toque seco. Fica bem por fora das calças ou por dentro.',
      en: 'A ribbed knit with a dry hand. Works tucked in or worn loose.',
    },
  },
  {
    id: 'tee-220',
    category: 'tees',
    garment: 'tee',
    price: 2450,
    colors: ['cal', 'noite', 'oliva'],
    name: { pt: 'T-shirt Pesada 220', en: 'Heavyweight Tee 220' },
    desc: {
      pt: 'Algodão penteado de 220 GSM. Mantém a forma lavagem após lavagem.',
      en: '220 GSM combed cotton that keeps its shape wash after wash.',
    },
  },
  {
    id: 'tee-oversized',
    category: 'tees',
    garment: 'teeWide',
    price: 2650,
    colors: ['areia', 'jacaranda', 'noite'],
    name: { pt: 'T-shirt Oversized Essencial', en: 'Essential Oversized Tee' },
    desc: {
      pt: 'Ombro descaído e corpo amplo. Algodão de 230 GSM com caimento pesado.',
      en: 'Dropped shoulders and a roomy body in drapey 230 GSM cotton.',
    },
  },
  {
    id: 'trouser-baggy',
    category: 'trousers',
    garment: 'trouser',
    price: 4500,
    colors: ['noite', 'areia', 'baia'],
    name: { pt: 'Calça Larga de Sarja', en: 'Wide Twill Trouser' },
    desc: {
      pt: 'Perna larga e cintura alta, em sarja de algodão. Elegante de dia e à noite.',
      en: 'A high waist and wide leg in cotton twill. Polished from day to night.',
    },
  },
  {
    id: 'trouser-cargo',
    category: 'trousers',
    garment: 'cargo',
    price: 4100,
    colors: ['oliva', 'noite', 'areia'],
    name: { pt: 'Calça Cargo Utilitária', en: 'Utility Cargo Trouser' },
    desc: {
      pt: 'Bolsos laterais planos e cintura com cordão. Prática sem perder a linha.',
      en: 'Flat side pockets and a drawstring waist. Practical, still sharp.',
    },
  },
  {
    id: 'set-linen',
    category: 'sets',
    garment: 'set',
    price: 6800,
    colors: ['cal', 'areia', 'noite'],
    name: { pt: 'Conjunto de Verão', en: 'Summer Set' },
    desc: {
      pt: 'T-shirt e calça no mesmo tom, pensados para usar juntos ou em separado.',
      en: 'A tee and trouser in one tone, made to wear together or apart.',
    },
  },
];

// The TAMO house: what exists today and what comes next.
export const HOUSE_LINES = [
  { pt: 'Vestuário', en: 'Clothing', now: true },
  { pt: 'Calçado', en: 'Footwear' },
  { pt: 'Relógios', en: 'Watches' },
  { pt: 'Óculos de sol', en: 'Sunglasses' },
  { pt: 'Carteiras e malas', en: 'Wallets and bags' },
  { pt: 'Joalharia', en: 'Jewellery' },
  { pt: 'Cuidados de pele', en: 'Skincare' },
];

// Indicative garment measurements in cm — replace with the factory's spec sheet.
export const SIZE_CHART = {
  tops: [
    ['S', 50, 70, 44],
    ['M', 53, 72, 46],
    ['L', 56, 74, 48],
    ['XL', 59, 76, 50],
    ['XXL', 62, 78, 52],
  ],
  bottoms: [
    ['S', 76, 102, 30],
    ['M', 80, 104, 31],
    ['L', 84, 106, 32],
    ['XL', 90, 108, 33],
    ['XXL', 96, 110, 34],
  ],
};
