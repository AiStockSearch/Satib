import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export type PaidServicesPromotionPreviewFooterPaint = {
  messageColor: string;
};

export function createPaidServicesPromotionPreviewFooterStyles(paint: PaidServicesPromotionPreviewFooterPaint) {
  return StyleSheet.create({
    root: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(8),
      paddingHorizontal:10,
      borderRadius:vs(10),
      paddingVertical: vs(8),
      backgroundColor:'#F2F6F9'
    },
    message: {
      flex: 1,
      color: paint.messageColor,
      fontSize: ms(13),
      lineHeight: vs(14),
    },
  });
}
