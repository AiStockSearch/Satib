import { StyleSheet } from 'react-native';

import { SUBCATEGORIES_CARD_HEIGHT } from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.utils';
import { FONT_FAMILY } from '@/constants/fontFamily';
import type { AppRestyleTheme } from '@/theme';
import { ms, vs } from '@/utils/scale';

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
    minHeight: ms(48),
    zIndex: 0,
  },
  label: {
    position: 'absolute',
    left: ms(10),
    right: ms(26),
    top: ms(10),
    zIndex: 1,
    width:vs(100),
    fontSize: ms(14),
    lineHeight: ms(20),
    fontWeight: '700',
    letterSpacing: 0.28,
    fontFamily: FONT_FAMILY.interBold,
    textAlign: 'left',
    textShadowColor: 'rgba(255,255,255,0.95)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: ms(1.6),
  },
  imageBackdrop: {
    position: 'absolute',
    bottom: -10,
    right: 0,
    zIndex: 0,
  },
  image: {
    width:130,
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
