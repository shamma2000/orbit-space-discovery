import { TextStyle } from 'react-native';

export const fontFamilies = {
  headingRegular: 'SpaceGrotesk_400Regular',
  headingMedium: 'SpaceGrotesk_500Medium',
  headingSemiBold: 'SpaceGrotesk_600SemiBold',
  headingBold: 'SpaceGrotesk_700Bold',
  bodyRegular: 'Manrope_400Regular',
  bodyMedium: 'Manrope_500Medium',
  bodySemiBold: 'Manrope_600SemiBold',
  bodyBold: 'Manrope_700Bold',
} as const;

export const typography = {
  display: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.6,
  } satisfies TextStyle,
  h1: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: 24,
    lineHeight: 31,
    letterSpacing: -0.4,
  } satisfies TextStyle,
  h2: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: 19,
    lineHeight: 25,
    letterSpacing: -0.25,
  } satisfies TextStyle,
  h3: {
    fontFamily: fontFamilies.headingMedium,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: -0.15,
  } satisfies TextStyle,
  body: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: 15,
    lineHeight: 23,
    letterSpacing: 0,
  } satisfies TextStyle,
  bodyLead: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: 16,
    lineHeight: 26,
    letterSpacing: 0.05,
  } satisfies TextStyle,
  bodyMedium: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 15,
    lineHeight: 22,
  } satisfies TextStyle,
  bodyBold: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 15,
    lineHeight: 22,
  } satisfies TextStyle,
  metric: {
    fontFamily: fontFamilies.headingMedium,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.2,
    fontVariant: ['tabular-nums'],
  } satisfies TextStyle,
  metricLarge: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: 18,
    lineHeight: 22,
    letterSpacing: -0.2,
    fontVariant: ['tabular-nums'],
  } satisfies TextStyle,
  caption: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
  } satisfies TextStyle,
  label: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.1,
  } satisfies TextStyle,
  micro: {
    fontFamily: fontFamilies.headingMedium,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 0.6,
  } satisfies TextStyle,
  tabLabel: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.15,
  } satisfies TextStyle,
} as const;
