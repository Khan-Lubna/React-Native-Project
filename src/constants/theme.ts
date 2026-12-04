/**
 * Panchhee design tokens.
 *
 * These mirror the brand palette from the web app (`app/globals.css`) so the
 * mobile UI stays visually consistent with the buyer experience on web.
 */

export const colors = {
  // Brand
  darkBg: '#4b2785',
  lightBg: '#d4a8f6',
  accentYellow: '#e6c338',
  highlight: '#f2e0ff',
  darkHighlight: '#241242',

  // Semantic
  failure: '#e93a3f',
  success: '#90c349',

  // Text
  textBlack: '#404040',
  textWhite: '#f8f8f8',
  white: '#ffffff',
  black: '#000000',

  // Neutrals
  gray300: '#d1d5db',
  gray400: '#9ca3af',
  gray500: '#6b7280',
  gray700: '#374151',
  gray900: '#111827',

  // Overlays
  scrim: 'rgba(0, 0, 0, 0.35)',
  scrimStrong: 'rgba(0, 0, 0, 0.6)',
  card: 'rgba(0, 0, 0, 0.4)',
  chip: 'rgba(255, 255, 255, 0.1)',
  chipBorder: 'rgba(255, 255, 255, 0.3)',
} as const;

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  pill: 999,
} as const;

export const typography = {
  title: { fontSize: 20, lineHeight: 26, fontFamily: fonts.semibold },
  subtitle: { fontSize: 14, lineHeight: 20, fontFamily: fonts.regular },
  body: { fontSize: 14, lineHeight: 20, fontFamily: fonts.regular },
  price: { fontSize: 24, lineHeight: 30, fontFamily: fonts.semibold },
  button: { fontSize: 18, lineHeight: 24, fontFamily: fonts.semibold },
  caption: { fontSize: 12, lineHeight: 16, fontFamily: fonts.regular },
} as const;
