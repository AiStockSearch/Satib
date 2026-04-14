import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export type PaidServicesPromotionPreviewMobilePaint = {
  cardBackgroundColor: string;
  cardBorderColor: string;
  cardBorderWidth: number;
  titleColor: string;
  pillBackgroundColor: string;
  pillTextColor: string;
  plainPriceColor: string;
  urgentBadgeBg: string;
  urgentBadgeText: string;
  imagePlaceholderBg: string;
  imageBorderColor: string;
};

export function createPaidServicesPromotionPreviewMobileStyles(paint: PaidServicesPromotionPreviewMobilePaint) {
  return StyleSheet.create({
    root: {
      borderRadius: ms(14),
      borderWidth: paint.cardBorderWidth,
      borderColor: paint.cardBorderColor,
      backgroundColor: paint.cardBackgroundColor,
      overflow: 'hidden',
    },
    imageWrap: {
      width: '100%',
      aspectRatio: 16 / 10,
      backgroundColor: paint.imagePlaceholderBg,
      borderBottomWidth: s(1),
      borderBottomColor: paint.imageBorderColor,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    urgentBadge: {
      position: 'absolute',
      top: s(8),
      left: s(8),
      paddingHorizontal: s(8),
      paddingVertical: vs(4),
      borderRadius: ms(8),
      backgroundColor: paint.urgentBadgeBg,
      maxWidth: '88%',
    },
    urgentBadgeText: {
      color: paint.urgentBadgeText,
      fontSize: ms(11),
      lineHeight: vs(14),
    },
    body: {
      paddingHorizontal: s(12),
      paddingVertical: vs(10),
      gap: vs(8),
    },
    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(10),
    },
    pricePill: {
      flexShrink: 1,
      paddingHorizontal: s(8),
      paddingVertical: vs(4),
      borderRadius: ms(8),
      backgroundColor: paint.pillBackgroundColor,
    },
    pricePillText: {
      color: paint.pillTextColor,
      fontSize: ms(15),
      lineHeight: vs(18),
    },
    pricePlain: {
      flex: 1,
      flexShrink: 1,
      color: paint.plainPriceColor,
      fontSize: ms(16),
      lineHeight: vs(20),
    },
    title: {
      color: paint.titleColor,
      fontSize: ms(14),
      lineHeight: vs(18),
    },
  });
}
