import { DefaultTheme, Theme as NavigationTheme } from '@react-navigation/native';
import { darkColors, lightColors, ThemeColors } from './colors';
import { darkShadows, lightShadows, ThemeShadows } from './shadows';
import { borderRadius, MIN_TOUCH_TARGET, spacing } from './spacing';
import { fontFamilies, typography } from './typography';

export interface AppTheme {
  isDark: boolean;
  colors: ThemeColors;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  typography: typeof typography;
  shadows: ThemeShadows;
  minTouchTarget: number;
}

export const lightTheme: AppTheme = {
  isDark: false,
  colors: lightColors,
  spacing,
  borderRadius,
  typography,
  shadows: lightShadows,
  minTouchTarget: MIN_TOUCH_TARGET,
};

export const darkTheme: AppTheme = {
  isDark: true,
  colors: darkColors,
  spacing,
  borderRadius,
  typography,
  shadows: darkShadows,
  minTouchTarget: MIN_TOUCH_TARGET,
};

export function createNavigationTheme(theme: AppTheme): NavigationTheme {
  return {
    ...DefaultTheme,
    dark: theme.isDark,
    colors: {
      ...DefaultTheme.colors,
      primary: theme.colors.primary,
      background: theme.colors.background,
      card: theme.colors.surface,
      text: theme.colors.textPrimary,
      border: theme.colors.border,
      notification: theme.colors.teal,
    },
    fonts: {
      regular: {
        fontFamily: fontFamilies.bodyRegular,
        fontWeight: '400',
      },
      medium: {
        fontFamily: fontFamilies.bodyMedium,
        fontWeight: '500',
      },
      bold: {
        fontFamily: fontFamilies.headingSemiBold,
        fontWeight: '600',
      },
      heavy: {
        fontFamily: fontFamilies.headingBold,
        fontWeight: '700',
      },
    },
  };
}

export {
  borderRadius,
  darkColors,
  fontFamilies,
  lightColors,
  MIN_TOUCH_TARGET,
  spacing,
  typography,
};
