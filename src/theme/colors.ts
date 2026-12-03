export const palette = {
  // Brand & Space accents
  spaceBlue: '#1E3A8A',
  nebulaPurple: '#6366F1',
  nebulaLight: '#EEF2FF',
  starGold: '#F59E0B',

  // Neutrals
  white: '#FFFFFF',
  slate50: '#F8FAFC',
  slate100: '#F1F5F9',
  slate200: '#E2E8F0',
  slate400: '#94A3B8',
  slate600: '#475569',
  slate800: '#1E293B',
  slate900: '#0F172A',
  black: '#020617',

  // Semantic
  success: '#10B981',
  error: '#EF4444',
  errorLight: '#FEE2E2',
  warning: '#F59E0B',
};

export const lightColors = {
  background: palette.slate50,
  surface: palette.white,
  surfaceSecondary: palette.slate100,
  textPrimary: palette.slate900,
  textSecondary: palette.slate600,
  textMuted: palette.slate400,
  primary: palette.nebulaPurple,
  primaryLight: palette.nebulaLight,
  primaryText: palette.white,
  border: palette.slate200,
  danger: palette.error,
  dangerLight: palette.errorLight,
  success: palette.success,
  favourite: palette.starGold,
};

export const darkColors: typeof lightColors = {
  background: palette.black,
  surface: palette.slate900,
  surfaceSecondary: palette.slate800,
  textPrimary: palette.slate50,
  textSecondary: palette.slate400,
  textMuted: palette.slate600,
  primary: palette.nebulaPurple,
  primaryLight: '#312E81',
  primaryText: palette.white,
  border: palette.slate800,
  danger: palette.error,
  dangerLight: '#450A0A',
  success: palette.success,
  favourite: palette.starGold,
};

export type ThemeColors = typeof lightColors;
