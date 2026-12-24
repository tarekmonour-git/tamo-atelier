# TAMO Atelier - Project Rules

## Brand
- TAMO is a fashion and lifestyle house born in Maputo, Mozambique. Clothing first (Collection 001: polos, tees, trousers, sets); footwear, watches, sunglasses, wallets/bags, jewellery and skincare later.
- Hero motif: the TAMO wordmark as windows onto falling jacaranda blossoms (Maputo's jacaranda avenues). Keep it the one bold element; everything else stays quiet.
- No borrowed imagery: no model photos or product photos from other stores. Use the drawn garments in `components/Garment.jsx` until TAMO's own photography exists (add `photos` to a product in `data/catalog.js`).

## Palette (low saturation reads as premium)
- Haze `#EAE8EE` background · Ink `#1C1B26` text and dark sections · Jacaranda `#6B5C8C` actions · Limestone `#D8D3CA` product grounds · Brass `#957650` small details only.
- Defined as Tailwind theme tokens in `src/index.css` (`bg-haze`, `text-ink`, `bg-jacaranda`, ...).

## Type
- Display: Bodoni Moda (self-hosted via @fontsource). Text: Hanken Grotesk. Sentence case; no all-caps labels.

## Technical standards
- Keep `src/App.jsx` lean; sections live in `src/components/`, copy in `src/i18n/copy.js`, products in `src/data/catalog.js`, contact details in `src/config/brand.js`.
- Bilingual PT/EN: Portuguese is the default; render only the active language.
- Mobile modals: `h-[92dvh]`, scrollable body, sticky bottom CTA. Tap targets at least 44px.
- Framer Motion for drawers, sheets and state changes; respect `prefers-reduced-motion`.
- Checkout goes to WhatsApp when `whatsappNumber` is set, otherwise to email.
