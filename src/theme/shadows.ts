import { Platform, ViewStyle } from 'react-native';

export interface ThemeShadows {
  none: ViewStyle;
  subtle: ViewStyle;
  elevated: ViewStyle;
}

export const lightShadows: ThemeShadows = {
  none: {},
  subtle: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#202C43',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
    },
    android: {
      elevation: 1,
    },
    default: {
      boxShadow: '0px 2px 8px rgba(32, 44, 67, 0.06)',
    } as ViewStyle,
  })!,
  elevated: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#202C43',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 16,
    },
    android: {
      elevation: 3,
    },
    default: {
      boxShadow: '0px 6px 18px rgba(32, 44, 67, 0.09)',
    } as ViewStyle,
  })!,
};

export const darkShadows: ThemeShadows = {
  none: {},
  subtle: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#0A101C',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 10,
    },
    android: {
      elevation: 2,
    },
    default: {
      boxShadow: '0px 2px 10px rgba(8, 12, 22, 0.35)',
    } as ViewStyle,
  })!,
  elevated: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#070B14',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.36,
      shadowRadius: 20,
    },
    android: {
      elevation: 4,
    },
    default: {
      boxShadow: '0px 8px 22px rgba(6, 10, 18, 0.45)',
    } as ViewStyle,
  })!,
};
