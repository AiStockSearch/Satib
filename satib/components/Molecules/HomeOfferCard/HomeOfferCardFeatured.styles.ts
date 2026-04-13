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
      left:-20,
      justifyContent: 'center',
      gap: vs(15),
      marginRight: '40%',
    },
    badge: {
      borderWidth: 1,
      backgroundColor: 'rgba(39, 93, 127, 0.1)',
      borderColor: '#ffffff',
      paddingHorizontal: s(10),
      paddingVertical: vs(5),
      borderRadius: s(10),
    },
    badgeLabel: {
      color: '#275D7F',
      fontWeight: 'semibold',
      fontSize: ms(10),
      lineHeight: ms(10),
      textAlign: 'center',
      letterSpacing: -0.2,
    },
    headline: {
      color: colors.homeOfferFeaturedHeadline,
      paddingHorizontal: s(10),
      textAlign: 'center',
      fontSize: ms(16),
      lineHeight: ms(18),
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
      fontWeight: 'semibold',
      fontSize: ms(16),
      color: '#ffffff',
      textAlign: 'center',
      letterSpacing: -0.2,
    },
  });
}
