export const cosmicPalette = {
  // Light Mode Observatory Palette
  lightBgMain: '#F2F3F5',
  lightBgSecondary: '#EAEDF2',
  lightSurface: '#FAFAFC',
  lightSurfaceElevated: '#FFFFFF',
  lightTextPrimary: '#202C43',
  lightTextSecondary: '#758094',
  lightTextMuted: '#8B96AA',
  lightAccentPrimary: '#536C96',
  lightAccentPrimaryPressed: '#435A80',
  lightAccentSecondary: '#8998C2',
  lightTeal: '#6F9DAB',
  lightViolet: '#C3A7DC',
  lightBorder: '#E0E4EB',
  lightBorderSubtle: '#E8ECF2',

  // Dark Mode Midnight Observatory Palette
  darkBgMain: '#141D2E',
  darkBgSecondary: '#19243A',
  darkSurface: '#202C43',
  darkSurfaceElevated: '#27344D',
  darkTextPrimary: '#E9EDF5',
  darkTextSecondary: '#AAB5C8',
  darkTextMuted: '#7B88A1',
  darkAccentPrimary: '#9BAED8',
  darkAccentPrimaryPressed: '#B0C0E3',
  darkAccentSecondary: '#8296C6',
  darkTeal: '#82B5BC',
  darkViolet: '#B9A2DC',
  darkBorder: '#303D55',
  darkBorderSubtle: '#26334A',

  // Semantic accents (tuned for editorial restraint)
  lightDanger: '#C44954',
  lightDangerSurface: '#F8EAEB',
  darkDanger: '#E07A82',
  darkDangerSurface: 'rgba(224, 122, 130, 0.14)',

  lightSuccess: '#4E8F7C',
  darkSuccess: '#6FB59F',

  lightFavourite: '#C65569',
  lightFavouriteSurface: '#F7EAED',
  darkFavourite: '#E27E91',
  darkFavouriteSurface: 'rgba(226, 126, 145, 0.16)',
} as const;

export interface ThemeColors {
  background: string;
  backgroundSecondary: string;
  surface: string;
  surfaceElevated: string;
  surfaceSecondary: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  primary: string;
  primaryPressed: string;
  primaryLight: string;
  primaryText: string;
  secondary: string;
  secondaryLight: string;
  teal: string;
  tealLight: string;
  violet: string;
  violetLight: string;
  border: string;
  borderSubtle: string;
  danger: string;
  dangerLight: string;
  success: string;
  favourite: string;
  favouriteLight: string;
  orbitalLine: string;
  orbitalLineStrong: string;
  orbitalNode: string;
  imageOverlayButton: string;
  imageOverlayText: string;
  imageOverlayTextMuted: string;
  imageOverlayDot: string;
  heroTopScrimStart: string;
  heroTopScrimEnd: string;
  backgroundTransparent: string;
  scrimTop: string;
  scrimMid: string;
  scrimBottom: string;
}

export const lightColors: ThemeColors = {
  // Core surfaces
  background: cosmicPalette.lightBgMain,
  backgroundSecondary: cosmicPalette.lightBgSecondary,
  surface: cosmicPalette.lightSurface,
  surfaceElevated: cosmicPalette.lightSurfaceElevated,
  surfaceSecondary: cosmicPalette.lightBgSecondary,

  // Typography
  textPrimary: cosmicPalette.lightTextPrimary,
  textSecondary: cosmicPalette.lightTextSecondary,
  textMuted: cosmicPalette.lightTextMuted,

  // Brand & scientific accents
  primary: cosmicPalette.lightAccentPrimary,
  primaryPressed: cosmicPalette.lightAccentPrimaryPressed,
  primaryLight: '#E7ECF4',
  primaryText: '#FAFAFC',
  secondary: cosmicPalette.lightAccentSecondary,
  secondaryLight: '#ECEFF7',
  teal: cosmicPalette.lightTeal,
  tealLight: '#E6F0F3',
  violet: cosmicPalette.lightViolet,
  violetLight: '#F3EDF8',

  // Hairlines & dividers
  border: cosmicPalette.lightBorder,
  borderSubtle: cosmicPalette.lightBorderSubtle,

  // Semantic states
  danger: cosmicPalette.lightDanger,
  dangerLight: cosmicPalette.lightDangerSurface,
  success: cosmicPalette.lightSuccess,
  favourite: cosmicPalette.lightFavourite,
  favouriteLight: cosmicPalette.lightFavouriteSurface,

  // Celestial & media overlays
  orbitalLine: 'rgba(83, 108, 150, 0.14)',
  orbitalLineStrong: 'rgba(83, 108, 150, 0.28)',
  orbitalNode: 'rgba(111, 157, 171, 0.65)',
  imageOverlayButton: 'rgba(20, 29, 46, 0.56)',
  imageOverlayText: '#F5F7FB',
  imageOverlayTextMuted: 'rgba(233, 237, 245, 0.82)',
  imageOverlayDot: 'rgba(233, 237, 245, 0.55)',
  heroTopScrimStart: 'rgba(20, 29, 46, 0.48)',
  heroTopScrimEnd: 'rgba(20, 29, 46, 0)',
  backgroundTransparent: 'rgba(242, 243, 245, 0)',
  scrimTop: 'rgba(20, 29, 46, 0.04)',
  scrimMid: 'rgba(20, 29, 46, 0.42)',
  scrimBottom: 'rgba(20, 29, 46, 0.88)',
};

export const darkColors: ThemeColors = {
  // Core surfaces
  background: cosmicPalette.darkBgMain,
  backgroundSecondary: cosmicPalette.darkBgSecondary,
  surface: cosmicPalette.darkSurface,
  surfaceElevated: cosmicPalette.darkSurfaceElevated,
  surfaceSecondary: cosmicPalette.darkBgSecondary,

  // Typography
  textPrimary: cosmicPalette.darkTextPrimary,
  textSecondary: cosmicPalette.darkTextSecondary,
  textMuted: cosmicPalette.darkTextMuted,

  // Brand & scientific accents
  primary: cosmicPalette.darkAccentPrimary,
  primaryPressed: cosmicPalette.darkAccentPrimaryPressed,
  primaryLight: 'rgba(155, 174, 216, 0.14)',
  primaryText: '#141D2E',
  secondary: cosmicPalette.darkAccentSecondary,
  secondaryLight: 'rgba(130, 150, 198, 0.14)',
  teal: cosmicPalette.darkTeal,
  tealLight: 'rgba(130, 181, 188, 0.14)',
  violet: cosmicPalette.darkViolet,
  violetLight: 'rgba(185, 162, 220, 0.14)',

  // Hairlines & dividers
  border: cosmicPalette.darkBorder,
  borderSubtle: cosmicPalette.darkBorderSubtle,

  // Semantic states
  danger: cosmicPalette.darkDanger,
  dangerLight: cosmicPalette.darkDangerSurface,
  success: cosmicPalette.darkSuccess,
  favourite: cosmicPalette.darkFavourite,
  favouriteLight: cosmicPalette.darkFavouriteSurface,

  // Celestial & media overlays
  orbitalLine: 'rgba(155, 174, 216, 0.14)',
  orbitalLineStrong: 'rgba(155, 174, 216, 0.28)',
  orbitalNode: 'rgba(130, 181, 188, 0.72)',
  imageOverlayButton: 'rgba(20, 29, 46, 0.68)',
  imageOverlayText: '#F5F7FB',
  imageOverlayTextMuted: 'rgba(233, 237, 245, 0.82)',
  imageOverlayDot: 'rgba(233, 237, 245, 0.55)',
  heroTopScrimStart: 'rgba(20, 29, 46, 0.56)',
  heroTopScrimEnd: 'rgba(20, 29, 46, 0)',
  backgroundTransparent: 'rgba(20, 29, 46, 0)',
  scrimTop: 'rgba(20, 29, 46, 0.08)',
  scrimMid: 'rgba(20, 29, 46, 0.50)',
  scrimBottom: 'rgba(20, 29, 46, 0.94)',
};
