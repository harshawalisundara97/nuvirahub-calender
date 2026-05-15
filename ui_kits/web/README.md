# NuviraHub Web UI Kit

High-fidelity recreation of the three core NuviraHub web surfaces.

## Pages

1. **Landing** — Navbar · noise-textured hero · category filter pills · featured-events horizontal rail · editorial band · minimal footer.
2. **Event Detail** — Full-bleed hero with dark gradient and metadata · 65/35 two-column body · performer chips · venue map placeholder · sticky purchase card with three tiers and steppers.
3. **Checkout (Step 2 — Attendee)** — Centred gold step indicator · 60/40 form + order summary · gold focus rings on dark inputs · gold total.

## Files

- `index.html` — the demo; switches between pages via bottom floating switcher
- `styles.css` — shared kit styles (navbar, buttons, pills, event card, footer)
- `pages.css` — page-specific styles
- `Components.jsx` — `Navbar`, `Wordmark`, `SectionRule`, `PillRow`, `EventCard`, `Footer`, icon set
- `LandingPage.jsx`
- `EventDetailPage.jsx`
- `CheckoutPage.jsx`

All components attach to `window.NH` so screens can compose them without bundling. All depend on `colors_and_type.css` from project root.

## Conventions

- All sizes in px, all colours via CSS variables.
- Mobile breakpoints: 820 px (nav + 2-col → 1-col), 720 px (type scale-down).
- Class naming uses BEM-ish dashes (`.evt__title`, `.btn--primary`).
- React components are functional + hooks only.
