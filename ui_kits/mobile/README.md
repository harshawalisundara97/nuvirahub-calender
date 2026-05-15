# NuviraHub Mobile UI Kit

Three React Native screens rendered as static 390×844 HTML mockups.

## Screens

1. **Home** — Status bar · greeting row + gold-rimmed avatar · search · category pills · ornate divider · "Featured" horizontal rail (280×160 cards) · "Near You" compact list · bottom tab bar with gold-active state.
2. **Event Detail** — 220 px hero image with dark scrim · floating back/share icon buttons · scrollable body with title / meta / performers chips / description / three tier cards · fixed bottom buy-bar.
3. **My Tickets** — Header · luxury "ticket stub" card with gold border, corner filigree, dashed perforation, QR code on ivory, tier / seat / doors info, gold NuviraHub wordmark · Apple Wallet + Google Pay outlined buttons.

## Files

- `index.html` — renders all three phones side-by-side
- `styles.css` — phone frame, status bar, search, pills, tab bar, home indicator
- `screens.css` — per-screen styling
- `Components.jsx` — shared (`PhoneFrame`, `StatusBar`, `TabBar`, `FauxQR`, icon set)
- `HomeScreen.jsx`
- `EventDetailScreen.jsx`
- `MyTicketsScreen.jsx`

All components attach to `window.NHM`.

## Notes

These are HTML mockups, not RN code. Use them as visual reference and copy the values into `tokens.rn.js`-driven RN styles when implementing for real. The QR code is a deterministic faux pattern — replace with `react-native-qrcode-svg` or equivalent.
