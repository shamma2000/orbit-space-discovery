import { darkColors, lightColors, ThemeColors } from './colors';
import { borderRadius, MIN_TOUCH_TARGET, spacing } from './spacing';
import { typography } from './typography';

export interface AppTheme {
  colors: ThemeColors;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  typography: typeof typography;
  minTouchTarget: number;
}

export const lightTheme: AppTheme = {
  colors: lightColors,
  spacing,
  borderRadius,
  typography,
  minTouchTarget: MIN_TOUCH_TARGET,
};

export const darkTheme: AppTheme = {
  colors: darkColors,
  spacing,
  borderRadius,
  typography,
  minTouchTarget: MIN_TOUCH_TARGET,
};

export { borderRadius, darkColors, lightColors, MIN_TOUCH_TARGET, spacing, typography };
