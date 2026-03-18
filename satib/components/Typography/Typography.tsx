import React from 'react';

import { Text } from '@/components/Themed';

import type { TypographyFamily, TypographyProps, TypographyWeight } from './Typography.types';
import {
  fontFamilyStyles,
  typographyVariantStyles,
  type FontFamilyKey,
  type TypographyVariantKey,
} from './Typography.styles';

function getFontFamilyKey({
  family,
  weight,
  italic,
}: {
  family: TypographyFamily;
  weight: TypographyWeight;
  italic: boolean;
}): FontFamilyKey {
  if (family === 'mono') return 'SpaceMono';

  const w = weight;
  const isInterDisplay = family === 'interDisplay';

  const pick = (interKey: FontFamilyKey, interDisplayKey: FontFamilyKey) =>
    isInterDisplay ? interDisplayKey : interKey;

  switch (w) {
    case 'regular':
      return italic
        ? pick('InterItalic', 'InterDisplayItalic')
        : pick('InterRegular', 'InterDisplayRegular');
    case 'light':
      return italic
        ? pick('InterLightItalic', 'InterDisplayLightItalic')
        : pick('InterLight', 'InterDisplayLight');
    case 'thin':
      return italic
        ? pick('InterThinItalic', 'InterDisplayThinItalic')
        : pick('InterThin', 'InterDisplayThin');
    case 'medium':
      return italic
        ? pick('InterMediumItalic', 'InterDisplayMediumItalic')
        : pick('InterMedium', 'InterDisplayMedium');
    case 'semibold':
      return italic
        ? pick('InterSemiBoldItalic', 'InterDisplaySemiBoldItalic')
        : pick('InterSemiBold', 'InterDisplaySemiBold');
    case 'bold':
      return italic
        ? pick('InterBoldItalic', 'InterDisplayBoldItalic')
        : pick('InterBold', 'InterDisplayBold');
    case 'black':
      return italic
        ? pick('InterBlackItalic', 'InterDisplayBlackItalic')
        : pick('InterBlack', 'InterDisplayBlack');
    case 'extraLight':
      return italic
        ? pick('InterExtraLightItalic', 'InterDisplayExtraLightItalic')
        : pick('InterExtraLight', 'InterDisplayExtraLight');
    case 'extraBold':
      return italic
        ? pick('InterExtraBoldItalic', 'InterDisplayExtraBoldItalic')
        : pick('InterExtraBold', 'InterDisplayExtraBold');
    default:
      return italic
        ? pick('InterItalic', 'InterDisplayItalic')
        : pick('InterRegular', 'InterDisplayRegular');
  }
}

export function Typography(props: TypographyProps) {
  const {
    variant = 'body',
    family = 'inter',
    weight = 'regular',
    italic = false,
    style,
    ...textProps
  } = props;

  const variantStyle = typographyVariantStyles[variant as TypographyVariantKey];
  const fontKey = getFontFamilyKey({ family, weight, italic });
  const fontStyle = fontFamilyStyles[fontKey];

  return <Text {...textProps} style={[variantStyle, fontStyle, style]} />;
}
