/**
 * TAMO Store Configuration
 */
const productsImg = (name) => `/assets/products/${name}`;

export const tamoData = {
  brand: {
    name: "TAMO",
    currency: "MZN",
    whatsappNumber: "+258840000000",
    studioHours: "Mon–Sat 09:00–18:00",
  },
  i18n: {
    en: {
      nav: { drop: "Drop 001", manifesto: "Manifesto", craft: "Craft & Specs", lookbook: "Lookbook" },
      hero: { badge: "COLLECTION 001", headline: "BUILT TO ENDURE.", sub: "Maputo, Mozambique", shop: "Shop Drop 001", lookbook: "Lookbook" },
      manifesto: { label: "The Brand Philosophy", title: "BUILT FOR STRUCTURE. DESIGNED TO ENDURE.", body: "TAMO bridges brutalist architectural precision with the organic warmth of Maputo. Every garment in Drop 001 is rigorously constructed with heavy-gauge textiles, engineered seams, and uncompromising silhouettes meant to outlast trends." },
      drop: { count: "Architectural Silhouettes / Limited Run", add: "Add to Bag" },
      craft: { label: "Uncompromising Standards", title: "THE CRAFT & PACKAGING", body: "Every TAMO piece is built using heavy 220 GSM to 230 GSM combed cotton." },
      footer: { studio: "TAMO STUDIO", nav: "Navigation", contact: "Direct Contact", newsletter: "Newsletter Waitlist", rights: "© 2026 TAMO STORE. ALL RIGHTS RESERVED." },
      cart: { title: "SHOPPING BAG", empty: "Your bag is currently empty", explore: "Explore Drop 001", subtotal: "Subtotal", checkout: "Instant WhatsApp Checkout", size: "Size" },
      contact: { title: "Contact Studio", chat: "Chat on WhatsApp", hours: "Studio Hours" },
    },
    pt: {
      nav: { drop: "Drop 001", manifesto: "Manifesto", craft: "Tecido & Acabamento", lookbook: "Lookbook" },
      hero: { badge: "COLEÇÃO 001", headline: "FEITO PARA DURAR.", sub: "Maputo, Moçambique", shop: "Comprar Drop 001", lookbook: "Lookbook" },
      manifesto: { label: "Filosofia da Marca", title: "FEITO PARA A ESTRUTURA. DESENHADO PARA DURAR.", body: "A TAMO une a precisão brutalista arquitectónica à calorosa organicidade de Maputo. Cada peça do Drop 001 é rigorosamente construída com têxteis de alto gramagem, costuras engenheiradas e silhuetas intransigentes feitas para superar tendências." },
      drop: { count: "Silhuetas Arquitectónicas / Série Limitada", add: "Adicionar ao Saco" },
      craft: { label: "Padrões Intransigentes", title: "O TECIDO & EMBALAGEM", body: "Cada peça TAMO é feita com algodão penteado pesado de 220 a 230 GSM." },
      footer: { studio: "ESTÚDIO TAMO", nav: "Navegação", contact: "Contacto Directo", newsletter: "Lista de Espera", rights: "© 2026 TAMO STORE. TODOS OS DIREITOS RESERVADOS." },
      cart: { title: "SACO DE COMPRAS", empty: "O seu saco está vazio", explore: "Explorar Drop 001", subtotal: "Subtotal", checkout: "Checkout WhatsApp Instantâneo", size: "Tamanho" },
      contact: { title: "Contactar Estúdio", chat: "Conversar no WhatsApp", hours: "Horário do Estúdio" },
    },
  },
  hero: {
    models: [
      "/assets/hero/hero-1-png.png",
      "/assets/hero/hero-2-png.png",
      "/assets/hero/hero-3-png.png",
      "/assets/hero/hero-4-png.png",
      "/assets/hero/hero-5-png.png",
    ],
    headline: "BUILT TO ENDURE.",
    subheadline: "Maputo, Mozambique",
    badge: "COLLECTION 001",
  },
  drop001: [
    { id: "01", name: "220 GSM BOXY TEE", subtitle: "HEAVYWEIGHT GRAPHIC TEE", price: 2450, sizes: ["S","M","L","XL"], details: "Cut from 220 GSM 100% combed batik cotton.", images: [productsImg("Fire Nation Aesthetic _ Premium Oversized Streetwear Tee.jpg"), productsImg("T469 Vintage Washed Black Cat Floral T Shirt Double Sided Print Streetwear Casual Tee.jpg"), productsImg("Inner Peace Oversized Graphic T-Shirt _ Japanese Zen Aesthetic Tee.jpg")] },
    { id: "02", name: "TEXTURED KNIT POLO", subtitle: "VINTAGE WASHED POLO", price: 3200, sizes: ["S","M","L","XL"], details: "230G double-sided washed knit.", images: [productsImg("Summer T-Shirt, 230G Double-Sided Washed T-Shirt, _Wave To Earth Journey_, Pattern Printed T-Shirt, Wax Printed Cotton Thickness, Outdoor Activity, Great Gift Item.jpg"), productsImg("Libertas Oversized Vintage T-Shirt _ Aesthetic Streetwear & Botanical Design.jpg"), productsImg("stylish shirt.jpg")] },
    { id: "03", name: "UTILITY CARGO PANTS", subtitle: "STRUCTURED TACTICAL TROUSER", price: 4100, sizes: ["S","M","L","XL"], details: "Futurecore heavy cotton twill.", images: [productsImg("Futurecore Black Cargo Trousers.jpg"), productsImg("Celana Pria.jpg"), productsImg("AESTHETIC WEAR FOR MAN.jpg")] },
    { id: "04", name: "ARCHITECTURAL BAGGY DENIM", subtitle: "WIDE-LEG HEAVY DENIM", price: 4500, sizes: ["S","M","L","XL"], details: "Heavyweight 14oz faded wash denim.", images: [productsImg("Élégance en Mouvement_.jpg"), productsImg("Men Slim Fit Black Lycra Blend Trousers.jpg"), productsImg("download (3).jpg")] },
    { id: "05", name: "OVERSIZED SPIDER LILY TEE", subtitle: "SOFT GRUNGE GRAPHIC TEE", price: 2650, sizes: ["S","M","L","XL"], details: "Japanese spider lily soft grunge print.", images: [productsImg("T171 Japanese Spider Lily Soft Grunge Anime Aesthetic Flower T-Shirt Summer Short-Sleeved Breathable.jpg"), productsImg("Japanese Graphic Tees for Men.jpg"), productsImg("download (4).jpg")] },
    { id: "06", name: "BLACK CAT FLORAL TEE", subtitle: "DOUBLE-SIDED VINTAGE TEE", price: 2550, sizes: ["S","M","L","XL"], details: "Vintage washed black cat floral print.", images: [productsImg("Black Cat Floral Pattern, Fun Print, Vintage Washed Pure Cotton T-Shirt, Y2k Style, American Street Style, Suitable For Both Men And Women To Wear.jpg"), productsImg("download (5).jpg"), productsImg("download (6).jpg")] },
    { id: "07", name: "INNER PEACE ZEN TEE", subtitle: "JAPANESE ZEN AESTHETIC TEE", price: 2700, sizes: ["S","M","L","XL"], details: "Japanese zen aesthetic graphic.", images: [productsImg("Inner Peace Oversized Graphic T-Shirt _ Japanese Zen Aesthetic Tee.jpg"), productsImg("NATURE AESTHETICS.jpg"), productsImg("download (7).jpg")] },
    { id: "08", name: "FIRE NATION OVERSIZED TEE", subtitle: "PREMIUM STREETWEAR TEE", price: 2800, sizes: ["S","M","L","XL"], details: "Premium oversized streetwear tee.", images: [productsImg("Fire Nation Aesthetic _ Premium Oversized Streetwear Tee.jpg"), productsImg("download (8).jpg"), productsImg("download (9).jpg")] },
    { id: "09", name: "ARMY GREEN BIRD TEE", subtitle: "HEAVYWEIGHT GRAPHIC TEE", price: 2900, sizes: ["S","M","L","XL"], details: "Army green heavyweight bird graphic.", images: [productsImg("Men's Heavyweight Bird Graphic T-Shirt in Army Green.jpg"), productsImg("download (10).jpg"), productsImg("download (11).jpg")] },
    { id: "10", name: "PORSCHE GT3 RS TEE", subtitle: "PREMIUM COTTON STREETWEAR", price: 3100, sizes: ["S","M","L","XL"], details: "Porsche 911 GT3 RS oversized.", images: [productsImg("Porsche 911 Gt3 Rs White Oversized T-shirt Premium Cotton Streetwear.jpg"), productsImg("download (12).jpg"), productsImg("download (14).jpg")] },
    { id: "11", name: "CASUAL LOOSE JOGGERS", subtitle: "STREETWEAR JOGGER PANTS", price: 3900, sizes: ["S","M","L","XL"], details: "Casual loose fit jogger pants.", images: [productsImg("Casual Loose Fit Jogger Pants With Back Pockets, Side Seam Contrasting Stripes And Comfortable Ribbed Cuffs _ SHEIN USA.jpg"), productsImg("Plus Size Men's Letter Graphic Drawstring Waist Cargo Pocket Jogger Pants Baggy Men Streetwear Manfinity Army Green.jpg"), productsImg("download (15).jpg")] },
    { id: "12", name: "BLACK CO-ORD SET", subtitle: "OVERSIZED TEE & TRACK PANTS", price: 6800, sizes: ["S","M","L","XL"], details: "Black streetwear co-ord set.", images: [productsImg("Black Streetwear Co-Ord Set for Men _ Oversized Graphic Tee & Baggy Track Pants.jpg"), productsImg("Men's Black Ribbed Quarter-Zip Pullover and Jogger Tracksuit Set.jpg"), productsImg("download (16).jpg")] },
  ],
};
