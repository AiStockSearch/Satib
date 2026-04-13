import { StyleSheet } from 'react-native';

import { SUBCATEGORIES_CARD_HEIGHT } from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.utils';
import type { AppRestyleTheme } from '@/theme';
import { ms, s } from '@/utils/scale';

export type HomeSubcategoryCardThemeColors = Pick<
  AppRestyleTheme['colors'],
  'foregroundRegular' | 'backgroundSurface'
>;

export const homeSubcategoryCardStaticStyles = StyleSheet.create({
  pressable: {
    borderRadius: ms(10),
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.9,
  },
  cardFace: {
    height: SUBCATEGORIES_CARD_HEIGHT,
    position: 'relative',
    overflow: 'hidden',
    borderRadius: ms(6),
  },
  /** Лёгкая подложка под подпись (поверх фото) — только при `image`. */
  labelScrim: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: ms(48),
    zIndex: 0,
  },
  label: {
    position: 'absolute',
    left: ms(5),
    right: ms(26),
    top: ms(5),
    zIndex: 1,
    fontSize: ms(12),
    lineHeight: ms(16),
    fontWeight: '600',
    fontFamily: 'Inter',
    textAlign: 'left',
  },
  imageBackdrop: {
    position: 'absolute',
    bottom: -20,
    right: 0,
    zIndex: -2,
  },
  image: {
    width:140,
    height:110,
    overflow: 'hidden',
  },
});

export function createHomeSubcategoryCardThemedStyles(colors: HomeSubcategoryCardThemeColors) {
  return StyleSheet.create({
    label: {
      color: '#275D7F',
    },
    labelScrim: {
      backgroundColor: colors.backgroundSurface,
      opacity: 0.88,
    },
  });
}
