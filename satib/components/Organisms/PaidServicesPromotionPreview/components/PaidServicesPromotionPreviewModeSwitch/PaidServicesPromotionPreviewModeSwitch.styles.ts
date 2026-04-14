import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export type PaidServicesPromotionPreviewModeSwitchPaint = {
  activeBorderColor: string;
  inactiveBorderColor: string;
  backgroundSurface: string;
};

export function createPaidServicesPromotionPreviewModeSwitchStyles(
  paint: PaidServicesPromotionPreviewModeSwitchPaint,
) {
  return StyleSheet.create({
    root: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(8),
    },
    button: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: vs(10),
      borderRadius: ms(12),
      borderWidth: s(1.5),
      backgroundColor: paint.backgroundSurface,
    },
    buttonActive: {
      borderColor: paint.activeBorderColor,
    },
    buttonInactive: {
      borderColor: paint.inactiveBorderColor,
    },
  });
}
