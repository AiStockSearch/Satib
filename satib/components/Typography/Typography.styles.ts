import { StyleSheet } from 'react-native';
import { ms, vs } from '@/utils/scale';

export const typographyVariantStyles = StyleSheet.create({
  inherit: {},

  // Standard type scale (lineHeight завязан на SV через vs()).
  title: {
    fontSize: ms(24),
    lineHeight: vs(30),
  },
  h1: {
    fontSize: ms(20),
    lineHeight: vs(26),
  },
  t: {
    fontSize: ms(16),
    lineHeight: vs(24),
  },
  span: {
    fontSize: ms(12),
    lineHeight: vs(16),
  },

  display: {
    fontSize: ms(40),
    lineHeight: vs(48),
  },
  heading1: {
    fontSize: ms(28),
    lineHeight: vs(34),
  },
  heading2: {
    fontSize: ms(22),
    lineHeight: vs(28),
  },
  body: {
    fontSize: ms(16),
    lineHeight: vs(24),
  },
  caption: {
    fontSize: ms(12),
    lineHeight: vs(16),
  },
  button: {
    fontSize: ms(14),
    lineHeight: vs(20),
  },
});

export const fontFamilyStyles = StyleSheet.create({
  SpaceMono: { fontFamily: 'SpaceMono' },

  InterRegular: { fontFamily: 'InterRegular' },
  InterItalic: { fontFamily: 'InterItalic' },
  InterLight: { fontFamily: 'InterLight' },
  InterLightItalic: { fontFamily: 'InterLightItalic' },
  InterThin: { fontFamily: 'InterThin' },
  InterThinItalic: { fontFamily: 'InterThinItalic' },
  InterMedium: { fontFamily: 'InterMedium' },
  InterMediumItalic: { fontFamily: 'InterMediumItalic' },
  InterSemiBold: { fontFamily: 'InterSemiBold' },
  InterSemiBoldItalic: { fontFamily: 'InterSemiBoldItalic' },
  InterBold: { fontFamily: 'InterBold' },
  InterBoldItalic: { fontFamily: 'InterBoldItalic' },
  InterBlack: { fontFamily: 'InterBlack' },
  InterBlackItalic: { fontFamily: 'InterBlackItalic' },
  InterExtraLight: { fontFamily: 'InterExtraLight' },
  InterExtraLightItalic: { fontFamily: 'InterExtraLightItalic' },
  InterExtraBold: { fontFamily: 'InterExtraBold' },
  InterExtraBoldItalic: { fontFamily: 'InterExtraBoldItalic' },

  InterDisplayRegular: { fontFamily: 'InterDisplayRegular' },
  InterDisplayItalic: { fontFamily: 'InterDisplayItalic' },
  InterDisplayLight: { fontFamily: 'InterDisplayLight' },
  InterDisplayLightItalic: { fontFamily: 'InterDisplayLightItalic' },
  InterDisplayThin: { fontFamily: 'InterDisplayThin' },
  InterDisplayThinItalic: { fontFamily: 'InterDisplayThinItalic' },
  InterDisplayMedium: { fontFamily: 'InterDisplayMedium' },
  InterDisplayMediumItalic: { fontFamily: 'InterDisplayMediumItalic' },
  InterDisplaySemiBold: { fontFamily: 'InterDisplaySemiBold' },
  InterDisplaySemiBoldItalic: { fontFamily: 'InterDisplaySemiBoldItalic' },
  InterDisplayBold: { fontFamily: 'InterDisplayBold' },
  InterDisplayBoldItalic: { fontFamily: 'InterDisplayBoldItalic' },
  InterDisplayBlack: { fontFamily: 'InterDisplayBlack' },
  InterDisplayBlackItalic: { fontFamily: 'InterDisplayBlackItalic' },
  InterDisplayExtraLight: { fontFamily: 'InterDisplayExtraLight' },
  InterDisplayExtraLightItalic: { fontFamily: 'InterDisplayExtraLightItalic' },
  InterDisplayExtraBold: { fontFamily: 'InterDisplayExtraBold' },
  InterDisplayExtraBoldItalic: { fontFamily: 'InterDisplayExtraBoldItalic' },
});

export type FontFamilyKey = keyof typeof fontFamilyStyles;
export type TypographyVariantKey = keyof typeof typographyVariantStyles;
