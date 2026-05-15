---
name: nuvirahub-design
description: Use this skill to generate well-branded interfaces and assets for NuviraHub (luxury event ticketing — refined, premium, theatrical; obsidian + gold + ivory; Cormorant Garamond + DM Sans), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. Always include `colors_and_type.css` first; build with CSS variables. For React Native work, import from `tokens.rn.js`.

If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions (audience, surface — web or mobile, single screen vs. flow, brand-strict vs. brand-flex), and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick reference

- **Colours:** obsidian `#0E0E0E` · card `#1A1A1A` · gold `#C9A84C` · champagne `#E8C97A` (hover) · aged gold `#8B6E2E` (borders) · ivory `#F5F0E8` (text)
- **Type:** Cormorant Garamond (display + headings, italic for emphasis) + DM Sans (body, UI, labels — weights 300–500)
- **Spacing:** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64
- **Radius:** 4 (subtle) · 12 (card) · 100 (pill)
- **Shadow card:** `0 4px 24px rgba(0,0,0,0.6)`
- **Voice:** confident, restrained, British, no exclamation marks, no emoji, Title Case buttons, UPPERCASE tracked labels
- **Icons:** Lucide 1.5-stroke, gold or aged-gold tint, no fills

## Files

- `README.md` — full brand brief, content fundamentals, visual foundations, iconography
- `colors_and_type.css` — CSS variables + base element styles
- `tokens.rn.js` — React Native mirror
- `fonts/` — webfont files (currently only DM Sans ExtraLight; flag substitutions)
- `preview/` — small specimen cards for every token category
- `ui_kits/web/` — landing, event detail, checkout (React + CSS, kit demo at `index.html`)
- `ui_kits/mobile/` — home, event detail, my tickets (390×844 phone mockups)
