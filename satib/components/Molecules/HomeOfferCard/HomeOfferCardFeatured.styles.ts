import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

/** Высота карточки в дизайн-пикселях до масштабирования `vs`. */
export const HOME_OFFER_CARD_FEATURED_DESIGN_H = 180;

export type HomeOfferCardFeaturedThemeColors = Pick<
  AppRestyleTheme['colors'],
  | 'homeOfferFeaturedBadgeBg'
  | 'homeOfferFeaturedBadgeBorder'
  | 'homeOfferFeaturedBadgeText'
  | 'homeOfferFeaturedHeadline'
  | 'figmaBasePrimary'
>;

export const homeOfferCardFeaturedStaticStyles = StyleSheet.create({
  card: {
    width: '100%',
    height: '100%',
    borderRadius: s(5),
  },
  backgroundImage: {
    borderRadius: s(5),
    height: '100%',
  },
  badgeTypography: {
    fontSize: ms(10),
    lineHeight: ms(10),
    textAlign: 'center',
  },
  ctaTypography: {
    fontSize: ms(14),
    lineHeight: ms(20),
    fontFamily: 'Inter',
    fontWeight: '500',
    textAlign: 'center',
  },
});

export function createHomeOfferCardFeaturedThemedStyles(
  colors: HomeOfferCardFeaturedThemeColors,
  layout: { cardWidth: number; cardHeight: number },
) {
  const { cardWidth, cardHeight } = layout;
  return StyleSheet.create({
    outer: {
      ...homeOfferCardFeaturedStaticStyles.card,
      width: cardWidth,
      height: cardHeight,
      paddingHorizontal: s(6),
    },
    imageBackground: {
      ...homeOfferCardFeaturedStaticStyles.card,
      height: cardHeight,
    },
    content: {
      height: cardHeight,
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(15),
      marginRight: '40%',
    },
    badge: {
      borderWidth: 1,
      backgroundColor: colors.homeOfferFeaturedBadgeBg,
      borderColor: colors.homeOfferFeaturedBadgeBorder,
      paddingHorizontal: s(10),
      paddingVertical: vs(5),
      borderRadius: s(10),
    },
    badgeLabel: {
      color: colors.homeOfferFeaturedBadgeText,
    },
    headline: {
      color: colors.homeOfferFeaturedHeadline,
      paddingHorizontal: s(10),
      textAlign: 'center',
      fontSize: ms(16),
      lineHeight: ms(18),
      fontFamily: 'Inter',
      fontWeight: '600',
    },
    cta: {
      backgroundColor: colors.figmaBasePrimary,
      paddingHorizontal: s(10),
      paddingVertical: vs(6),
      borderRadius: s(8),
      borderWidth: 1,
      borderColor: colors.figmaBasePrimary,
      width: '80%',
      alignItems: 'center',
      justifyContent: 'center',
    },
    ctaLabel: {
      color: colors.homeOfferFeaturedBadgeBorder,
    },
  });
}
