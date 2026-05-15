/**
 * NuviraHub — React Native design tokens
 * Mirror of colors_and_type.css for native mockups.
 * Import as: import tokens from './tokens.rn';
 */
import { StyleSheet, Platform } from "react-native";

export const colors = {
  obsidian:    "#0E0E0E",
  cardSurface: "#1A1A1A",
  gold:        "#C9A84C",
  champagne:   "#E8C97A",
  agedGold:    "#8B6E2E",
  ivory:       "#F5F0E8",

  // derived
  ivoryMuted:  "rgba(245,240,232,0.62)",
  ivoryFaint:  "rgba(245,240,232,0.38)",
  hairline:    "rgba(139,110,46,0.32)",
  scrim:       "rgba(14,14,14,0.72)",

  // semantic
  available:   "#6FA86A",
  limited:     "#C99A4C",
  soldout:     "#8A4A45",
};

export const fonts = {
  serif: Platform.select({
    ios: "Cormorant Garamond",
    android: "CormorantGaramond-Regular",
    default: "Cormorant Garamond",
  }),
  sans: Platform.select({
    ios: "DM Sans",
    android: "DMSans-Regular",
    default: "DM Sans",
  }),
};

export const type = StyleSheet.create({
  displayLg: { fontFamily: fonts.serif, fontSize: 48, lineHeight: 50, color: colors.ivory },
  displayMd: { fontFamily: fonts.serif, fontSize: 40, lineHeight: 42, color: colors.ivory },
  displaySm: { fontFamily: fonts.serif, fontSize: 32, lineHeight: 35, color: colors.ivory },
  h1:        { fontFamily: fonts.serif, fontSize: 24, lineHeight: 29, color: colors.ivory },
  h2:        { fontFamily: fonts.serif, fontSize: 20, lineHeight: 25, color: colors.ivory },
  bodyLg:    { fontFamily: fonts.sans,  fontSize: 16, lineHeight: 25, fontWeight: "400", color: colors.ivory },
  body:      { fontFamily: fonts.sans,  fontSize: 14, lineHeight: 22, fontWeight: "400", color: colors.ivory },
  label:     { fontFamily: fonts.sans,  fontSize: 12, lineHeight: 14, fontWeight: "500", color: colors.ivoryMuted, letterSpacing: 2, textTransform: "uppercase" },
});

export const spacing = {
  xs: 4, sm: 8, md: 12, base: 16, lg: 24, xl: 32, xxl: 48, xxxl: 64,
};

export const radius = {
  subtle: 4, card: 12, pill: 100,
};

export const shadow = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 24,
    elevation: 12,
  },
  modal: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 24 },
    shadowOpacity: 0.78,
    shadowRadius: 64,
    elevation: 24,
  },
};

export const motion = {
  durFast: 120,
  durDefault: 200,
  durPage: 350,
  // RN uses Animated.timing easing fns; document the curves here for parity:
  easeOut: "cubic-bezier(0.22, 0.61, 0.36, 1)",
  easeInOut: "cubic-bezier(0.65, 0, 0.35, 1)",
};

export default { colors, fonts, type, spacing, radius, shadow, motion };
