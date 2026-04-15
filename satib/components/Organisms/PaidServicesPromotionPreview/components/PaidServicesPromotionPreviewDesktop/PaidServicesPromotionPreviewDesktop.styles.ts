import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export type PaidServicesPromotionPreviewDesktopPaint = {
  cardBackgroundColor: string;
  cardBorderColor: string;
  cardBorderWidth: number;
  titleColor: string;
  placeholderBarColor: string;
  pillBackgroundColor: string;
  pillTextColor: string;
  plainPriceColor: string;
  urgentBadgeBg: string;
  urgentBadgeText: string;
  imagePlaceholderBg: string;
  imageBorderColor: string;
};

export function createPaidServicesPromotionPreviewDesktopStyles(paint: PaidServicesPromotionPreviewDesktopPaint) {
  return StyleSheet.create({
    root: {
      flexDirection: 'row',
      // padding: s(12),
      gap: s(12),
      borderRadius: ms(14),
      maxHeight: s(140),
      alignItems: 'flex-start',
    },
    imageWrap: {
      width: s(112),
      borderRadius: ms(10),
      overflow: 'hidden',
      borderWidth: s(1),
      backgroundColor:'#F4F4F4',
      borderColor: '#E4E4E4',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    urgentBadge: {
      position: 'absolute',
      top: s(6),
      left: s(6),
      paddingHorizontal: s(6),
      paddingVertical: vs(3),
      borderRadius: ms(6),
      backgroundColor: paint.urgentBadgeBg,
      maxWidth: '90%',
    },
    urgentBadgeText: {
      color: paint.urgentBadgeText,
      fontSize: ms(10),
      lineHeight: vs(12),
    },
    col: {
      flex: 1,
      minWidth: 0,
      justifyContent: 'center',
      gap: vs(8),
    },
    title: {
      color: paint.titleColor,
      fontSize: ms(14),
      lineHeight: vs(14),
    },
    pricePlain: {
      color: paint.plainPriceColor,
      fontSize: ms(16),
      lineHeight: vs(20),
    },
    pricePill: {
      alignSelf: 'flex-start',
      paddingHorizontal: s(8),
      paddingVertical: vs(4),
      borderRadius: ms(8),
      backgroundColor: '#FBE18A',
    },
    pricePillText: {
      color: paint.pillTextColor,
      fontSize: ms(14),
      lineHeight: vs(14),
    },
    bar: {
      height: vs(6),
      borderRadius: ms(3),
      backgroundColor: paint.placeholderBarColor,
    },
    barMid: {
      width: '78%',
    },
    barShort: {
      width: '56%',
    },
  });
}
