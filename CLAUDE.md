# TAMO Store - Project Rules

## Brand Identity & Palette
- **Obsidian**: `#0B0B0B` (Primary background, dark elements)
- **Crimson**: `#8B0D1A` (Primary accent, CTA, highlights)
- **Off-White**: `#F5F2ED` (Primary text, light backgrounds)
- **Grid Pattern**: Always use the custom grid pattern for section backgrounds.

## Product Strategy
- **Location**: Maputo, Mozambique.
- **Vibe**: Tropical streetwear, brutalist architectural precision.
- **Strict Rule**: NO winter items (no hoodies, jackets, coats, beanies).
- **Categories**: Heavyweight Tees, Polos & Shirts, Cargos & Trousers, Co-ord Sets.

## Technical Standards
- **Modularization**: Keep `src/App.jsx` lean. Create separate components in `src/components/` and configurations in `src/config/`.
- **Bilingual (EN/PT)**: Always support both languages. NEVER render both at the same time; strictly render only the active language based on the `lang` state.
- **Mobile Modals**: Must use `h-[92dvh]`, `overflow-y-auto`, and have a sticky bottom CTA.
- **Framer Motion**: Use for all smooth transitions, drawers, and modal entries.
- **Responsiveness**:
  - Desktop Hero: `lg` and above.
  - Mobile Hero: Below `lg`.
  - Product Card: Vertical price layout.

## Configuration
- Brand social links and contact info should be managed in `src/config/brand.js`.
