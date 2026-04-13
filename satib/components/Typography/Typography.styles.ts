import { StyleSheet } from 'react-native';
import { FONT_FAMILY_KEYS, type FontFamilyKeyPascal } from '@/constants/fontFamily';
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
  [FONT_FAMILY_KEYS.SpaceMono]: { fontFamily: FONT_FAMILY_KEYS.SpaceMono },

  [FONT_FAMILY_KEYS.InterRegular]: { fontFamily: FONT_FAMILY_KEYS.InterRegular },
  [FONT_FAMILY_KEYS.InterItalic]: { fontFamily: FONT_FAMILY_KEYS.InterItalic },
  [FONT_FAMILY_KEYS.InterLight]: { fontFamily: FONT_FAMILY_KEYS.InterLight },
  [FONT_FAMILY_KEYS.InterLightItalic]: { fontFamily: FONT_FAMILY_KEYS.InterLightItalic },
  [FONT_FAMILY_KEYS.InterThin]: { fontFamily: FONT_FAMILY_KEYS.InterThin },
  [FONT_FAMILY_KEYS.InterThinItalic]: { fontFamily: FONT_FAMILY_KEYS.InterThinItalic },
  [FONT_FAMILY_KEYS.InterMedium]: { fontFamily: FONT_FAMILY_KEYS.InterMedium },
  [FONT_FAMILY_KEYS.InterMediumItalic]: { fontFamily: FONT_FAMILY_KEYS.InterMediumItalic },
  [FONT_FAMILY_KEYS.InterSemiBold]: { fontFamily: FONT_FAMILY_KEYS.InterSemiBold },
  [FONT_FAMILY_KEYS.InterSemiBoldItalic]: { fontFamily: FONT_FAMILY_KEYS.InterSemiBoldItalic },
  [FONT_FAMILY_KEYS.InterBold]: { fontFamily: FONT_FAMILY_KEYS.InterBold },
  [FONT_FAMILY_KEYS.InterBoldItalic]: { fontFamily: FONT_FAMILY_KEYS.InterBoldItalic },
  [FONT_FAMILY_KEYS.InterBlack]: { fontFamily: FONT_FAMILY_KEYS.InterBlack },
  [FONT_FAMILY_KEYS.InterBlackItalic]: { fontFamily: FONT_FAMILY_KEYS.InterBlackItalic },
  [FONT_FAMILY_KEYS.InterExtraLight]: { fontFamily: FONT_FAMILY_KEYS.InterExtraLight },
  [FONT_FAMILY_KEYS.InterExtraLightItalic]: { fontFamily: FONT_FAMILY_KEYS.InterExtraLightItalic },
  [FONT_FAMILY_KEYS.InterExtraBold]: { fontFamily: FONT_FAMILY_KEYS.InterExtraBold },
  [FONT_FAMILY_KEYS.InterExtraBoldItalic]: { fontFamily: FONT_FAMILY_KEYS.InterExtraBoldItalic },

  [FONT_FAMILY_KEYS.InterDisplayRegular]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayRegular },
  [FONT_FAMILY_KEYS.InterDisplayItalic]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayItalic },
  [FONT_FAMILY_KEYS.InterDisplayLight]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayLight },
  [FONT_FAMILY_KEYS.InterDisplayLightItalic]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayLightItalic },
  [FONT_FAMILY_KEYS.InterDisplayThin]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayThin },
  [FONT_FAMILY_KEYS.InterDisplayThinItalic]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayThinItalic },
  [FONT_FAMILY_KEYS.InterDisplayMedium]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayMedium },
  [FONT_FAMILY_KEYS.InterDisplayMediumItalic]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayMediumItalic },
  [FONT_FAMILY_KEYS.InterDisplaySemiBold]: { fontFamily: FONT_FAMILY_KEYS.InterDisplaySemiBold },
  [FONT_FAMILY_KEYS.InterDisplaySemiBoldItalic]: { fontFamily: FONT_FAMILY_KEYS.InterDisplaySemiBoldItalic },
  [FONT_FAMILY_KEYS.InterDisplayBold]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayBold },
  [FONT_FAMILY_KEYS.InterDisplayBoldItalic]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayBoldItalic },
  [FONT_FAMILY_KEYS.InterDisplayBlack]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayBlack },
  [FONT_FAMILY_KEYS.InterDisplayBlackItalic]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayBlackItalic },
  [FONT_FAMILY_KEYS.InterDisplayExtraLight]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayExtraLight },
  [FONT_FAMILY_KEYS.InterDisplayExtraLightItalic]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayExtraLightItalic },
  [FONT_FAMILY_KEYS.InterDisplayExtraBold]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayExtraBold },
  [FONT_FAMILY_KEYS.InterDisplayExtraBoldItalic]: { fontFamily: FONT_FAMILY_KEYS.InterDisplayExtraBoldItalic },
});

export type FontFamilyKey = FontFamilyKeyPascal;
export type TypographyVariantKey = keyof typeof typographyVariantStyles;
