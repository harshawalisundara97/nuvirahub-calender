# NuviraHub Design System

A luxury event ticketing platform. Refined, premium, theatrical — Soho House meets concert hall.

This repository contains the visual foundations, tokens, components, and UI kits for designing NuviraHub surfaces (web + iOS/Android).

---

## Sources

This design system was assembled from a brand anchor brief provided directly by the team. A GitHub repository was also referenced:

- **GitHub:** [`harshawalisundara97/nuvirahub-calender`](https://github.com/harshawalisundara97/nuvirahub-calender) — the repo was empty at time of assembly (no files in `main`). When source is published, components and assets should be revisited against it. **Readers with access — explore that repo and feed the actual screens / tokens back into this system to sharpen fidelity.**

---

## Index

| File / folder | What it is |
|---|---|
| `colors_and_type.css` | All design tokens — colour, type, spacing, radius, shadow, motion — as CSS custom properties + base element styles. **Import this first.** |
| `tokens.rn.js` | React Native mirror — `colors`, `type`, `spacing`, `radius`, `shadow`, `motion` exports. |
| `fonts/` | Webfont files. Currently: `DMSans_24pt-ExtraLight.ttf` (brand-supplied). |
| `preview/` | One small HTML card per design concept — feed the Design System tab. |
| `ui_kits/web/` | High-fidelity web UI kit. `index.html` switches between Landing / Event Detail / Checkout. |
| `ui_kits/mobile/` | iOS/Android React Native screens as static HTML mockups. `index.html` shows Home / Event Detail / My Tickets in 390×844 phone frames. |
| `SKILL.md` | Agent-Skills manifest so Claude Code or other agents can invoke this system. |

---

## Brand at a glance

**Aesthetic.** Refined, theatrical, expensive. The product is the curator of an evening, not a marketplace. Every element earns its place.

**What we avoid.** Purple gradients, neon, vivid stock photography, drop-shadows for "depth", overuse of icons, emoji, casual sans-serifs, generic AI-design tropes (rounded card + colored left-border, busy gradient hero, etc).

**What we lean into.** Obsidian + gold + ivory. Serif headlines. Generous whitespace. Hairline rules. Subtle film grain on dark panels. Small, deliberate gold accents — never washes.

---

## Content Fundamentals

NuviraHub's voice is the **knowledgeable concierge** — assumes the reader has taste, never explains too much, never over-promises.

### Tone & voice
- **Confident, restrained.** "An evening of late Schubert." Not "Incredible concert you don't want to miss!"
- **Concrete over abstract.** Name the venue, the chef, the conductor. Specifics signal access.
- **British register.** Light formality. "Become a Member" not "Sign up". "Secure Your Tickets" not "Buy now". "Reserve" instead of "Book". British spellings (programme, theatre, favourite) when it suits.
- **No exclamation marks.** Ever. Use a serif title to do the lifting.
- **Editorial copy where most products would put marketing.** "Notes from the curator." "A programme of Schubert & Brahms." Treat copy like a printed programme.

### Casing
- **Title Case** for screens, sections, button labels, nav. ("Featured Events", "Get Tickets", "Secure Your Tickets")
- **UPPERCASE + 0.16–0.32em tracking** for labels, eyebrows, badges, tab labels. ("AUTUMN SEASON", "MUSIC", "FROM").
- **Sentence case** for descriptive body copy and form input labels (when label is wordy enough that title case feels stiff).

### Pronouns
- **"You" sparingly.** "Secure Your Tickets" is fine. Avoid "your dashboard" style — too operational.
- **First-person "we"** only in editorial / journal voice. "We don't sell tickets so much as compose evenings."

### Emoji & symbol use
- **No emoji.** Anywhere. Ever. They break the register.
- Sparing use of typographic ornaments: small diamond `◆` (rendered as a rotated 5×5 gold square in CSS), thin gold rules. Used as section dividers, not decoration.
- The italic letter "H" in the **NuviraHub** wordmark is the signature flourish.

### Numbers
- Currency always with the symbol, no decimals when zero. `£85`, `£362.25`.
- "From £45" pattern for lowest-tier price.
- Dates: `Sat 14 Nov · 19:30` — abbreviated weekday, day numeral, abbreviated month, 24-hour time with bullet separator.

### Example copy

| Wrong | Right |
|---|---|
| "Buy now and don't miss out!" | "Secure Your Tickets" |
| "Awesome events near you" | "Featured Events" / "Near You" |
| "Sign up for our newsletter" | "Become a Member" |
| "Available now!" | "Now Booking · Autumn Season" |
| "🎟️ Your Tickets" | "My Tickets" |

---

## Visual Foundations

### Colour
A six-token core palette plus a small set of derived neutrals and three muted status colours. Everything else is built from these. See `preview/colors-core.html` and `preview/colors-semantic.html`.

| Token | Hex | Role |
|---|---|---|
| `--obsidian` | `#0E0E0E` | Page background |
| `--card-surface` | `#1A1A1A` | Elevated surface |
| `--gold` | `#C9A84C` | Primary accent — burnished, not yellow |
| `--champagne` | `#E8C97A` | Hover / highlight |
| `--aged-gold` | `#8B6E2E` | Borders, low-emphasis text |
| `--ivory` | `#F5F0E8` | Primary text — warm white, never `#FFF` |

Status: `--status-available: #6FA86A` (aged green), `--status-limited: #C99A4C` (warm amber), `--status-soldout: #8A4A45` (muted oxblood). Status pills always use 14–18% alpha background + matching border.

**Rule:** Pure white is forbidden. Use `--ivory` for all light surfaces and text. Pure black is forbidden too — `--obsidian` is just off-black so gold reads warm against it.

### Type
- **Cormorant Garamond** — display + headings. Regular (400) is the default; italic for emphasis (the "H" in the wordmark, the second word of a two-part headline like "Extraordinary *Events.*"). Loaded from Google Fonts.
- **DM Sans** — body, UI labels, buttons. Weights 300–500 only. Loaded from `fonts/DMSans_24pt-ExtraLight.ttf` (see Font Substitutions below).
- Display sizes: 48 / 40 / 32 px. Headings: 24 / 20 px. Body: 16 / 14 px. Labels: 12 px UPPERCASE @ 0.16em tracking.

**Pairing rule:** A serif headline never sits without a tracked uppercase sans eyebrow above it. The eyebrow does the work the H1 used to do in less elegant designs.

### Spacing
4-based ramp: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64`. Component internals usually land on 12–24; section gaps land on 48–96. Be generous. The product reads as expensive in proportion to its whitespace.

### Borders, dividers, rules
Hairlines, never strokes. Borders are `1px solid rgba(139,110,46,0.32)` (aged gold @ 32% alpha) — almost invisible until you look for them. Strong dividers add a gradient fade at the ends so they don't square off into the layout. Cards use 1px hairline borders + `0 4px 24px rgba(0,0,0,0.6)` shadow for depth.

### Backgrounds
- Solid obsidian, almost always.
- Hero panels may carry a subtle **SVG noise / film-grain overlay** (`.noise-overlay::after`) at 6% opacity — adds material to the void.
- A faint gold radial gradient at the top of the page (8% alpha) is the only "gradient" we allow.
- **No** stock photography in chrome. Imagery is reserved for event content and is treated like a printed programme: dark-tonal, slightly desaturated.

### Corner radius
- **4 px** — inputs, badges, small chips. The "letterpress" radius.
- **12 px** — cards, modals, ticket stubs. The "card" radius.
- **100 px** — buttons, filter pills. Full-pill, no in-between.

Never mix radii. A page either uses 4+12+pill, or it doesn't ship.

### Shadows
Restrained. Cards: `0 4px 24px rgba(0,0,0,0.6)`. Modals: `0 24px 64px rgba(0,0,0,0.78)`. For the rare focused element, a gold glow: `0 0 0 1px rgba(201,168,76,0.35), 0 0 24px rgba(201,168,76,0.18)`.

### Hover / press
- **Buttons primary:** filled gold → champagne; slight `translateY(-1px)` lift.
- **Buttons secondary:** gold outline → champagne outline + 6% champagne-tint fill.
- **Cards:** `translateY(-2px)`, border deepens to 50% gold, shadow grows from 24 → 32.
- **Links:** gold → champagne. No underlines (except the wordmark rule which lives there permanently).
- **Press state:** no scale shrink; a quick 120 ms opacity dip to ~90% (handled by browser defaults).

### Transparency & blur
Used precisely. Navbar: `rgba(14,14,14,0.82)` + `backdrop-filter: blur(14px)`. Event-card image badges: `rgba(14,14,14,0.78)` + 8px blur. Icon buttons on hero images: same recipe. Never blur a content layer for its own sake.

### Motion
- **120 ms** — instant feedback (hover colour shifts, focus rings)
- **200 ms** — default (almost everything)
- **350 ms** — page-level transitions, hero parallax

Ease curves: `cubic-bezier(0.22, 0.61, 0.36, 1)` for ease-out (default), `cubic-bezier(0.65, 0, 0.35, 1)` for ease-in-out (page).

No bounces, no springs, no overshoots. The product never wiggles.

### Cards
Three flavours:

1. **Event card** — `#1A1A1A` surface, 12px radius, 16:9 image with gold category badge top-left, serif title, sans meta with thin gold icons, foot divider + gold price + small filled CTA. Hover lifts.
2. **Purchase card** — same surface, but with a 3px gold gradient bar across the top. Sticky on event detail pages.
3. **Ticket stub** — 1px **full gold** border (not hairline), gold filigree ornaments in TL/BR corners, dashed/dotted perforation across the middle (perf is implemented as a repeating gradient with two black circles for the punches), QR code on ivory background below.

### Imagery
Dark, slightly desaturated, warm-tonal. Most placeholder imagery in this kit is rendered as `linear-gradient(135deg, #2a1f10, #5a4220, #1a1208)` — golden-brown gradients that read as "the lighting in the room before the curtain". When real photography is added, run it through a warm filter and a slight darkening pass.

### Layout rules
- Max content width: **1280 px**, with 32 px gutter on web.
- Hero text capped at **800 px** wide so serif headlines don't break poorly.
- Two-column layouts (event detail, checkout): **65/35** or **60/40** — sidebars sticky on desktop, collapse on mobile.
- Mobile breakpoint: **820 px** for navigation collapse; **720 px** for type scale-down.

---

## Iconography

**System:** [Lucide](https://lucide.dev) — 1.5 px stroke, rounded line-caps and joins, no fills. The pairing of a thin Lucide stroke with a serif title is the entire visual signature of the system.

**Sizes:** 14 px inline (event-card meta rows), 16 px UI (buttons, search), 20–22 px navigation (tab bar icons). Never larger.

**Colour:** `--aged-gold` for low-emphasis (meta rows on cards), `--gold` for primary (tab bar active, icon buttons, hero meta). Never ivory or white.

**Used in this system:** Calendar, Pin (location), Search, Ticket, Venue, Profile, Star (featured), Home, Discover, Bag, Back, Share, Time, Wallet, Check, Chevron. See `preview/iconography.html`.

**Other iconography rules:**
- **No emoji.** Anywhere.
- **No filled icons.** Stroke only.
- **No coloured icons.** Always single-tone (gold or aged gold).
- **Custom marks:** the gold filigree on ticket stubs is hand-drawn in SVG and lives in `ui_kits/mobile/MyTicketsScreen.jsx` (the `Filigree` component). Treat it as a brand mark, not generic ornamentation — use only on ticket stubs.

If a Lucide icon doesn't exist for a need, do **not** invent one — substitute the closest match and flag it. Possible candidates for substitution: opera-mask, wine-glass-stem, etc.

---

## Font Substitutions

> **Flag for the team:** only **DMSans_24pt-ExtraLight.ttf** (weight 200) was provided. The CSS aliases the same file to weights 200/300/400/500 as a temporary fix so the system renders at every weight, but everything currently looks lighter than intended (especially buttons and labels). **Please supply the remaining DM Sans weights — at minimum 400 (Regular) and 500 (Medium).**
>
> **Cormorant Garamond** is loaded from Google Fonts. If a brand-licensed copy exists, drop it into `fonts/` and update the `@font-face` declarations in `colors_and_type.css`.

---

## How to use

```html
<!-- Import tokens first -->
<link rel="stylesheet" href="path/to/colors_and_type.css" />

<!-- Build with CSS variables -->
<h1 class="display-lg">An Evening with the Soloists</h1>
<p class="muted">Sat 14 Nov · 19:30</p>
<button class="btn btn--primary">Secure Your Tickets</button>
```

For React Native:
```js
import { colors, type, spacing, radius } from "./tokens.rn";

<Text style={type.displayLg}>An Evening with the Soloists</Text>
<View style={{ padding: spacing.lg, backgroundColor: colors.cardSurface, borderRadius: radius.card }} />
```

---

## Caveats & open work

- **GitHub repo was empty** — visual fidelity rests on the brand anchor brief, not real product code. Re-grounding when source lands is recommended.
- **Only one font weight supplied** (DM Sans ExtraLight). See "Font Substitutions" above.
- **Logo:** A black-and-white horizontal lockup is provided in `assets/logo.png` (1000×300, transparent margins). "NUVIRA" in white sits inside a black rectangle on the left; "HUB" sits in black on white on the right. Use as-is on dark or light backgrounds.
- **Iconography uses Lucide stroke shapes via inline SVG** — fine for prototyping, but for production consider importing `lucide-react` or `lucide-react-native` directly.
