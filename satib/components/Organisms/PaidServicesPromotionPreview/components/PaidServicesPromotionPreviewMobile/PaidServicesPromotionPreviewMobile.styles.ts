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
      width: s(154),
      // height: s(234),
      overflow: 'hidden', 
    },
    imageWrap: {
      height:vs(160),
      backgroundColor: paint.imagePlaceholderBg,
      borderWidth: s(1),
      overflow:'hidden',
      borderRadius:vs(4),
      borderColor:'#E4E4E4'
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
      marginTop:vs(4),
      gap:vs(4)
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
      fontSize: ms(14),
      lineHeight: vs(15),
    },
    title: {
      color: paint.titleColor,
      fontSize: ms(14),
      lineHeight: vs(15),
    },
  });
}
