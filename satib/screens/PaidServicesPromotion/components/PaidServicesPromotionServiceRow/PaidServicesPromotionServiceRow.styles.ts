import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

/** Текстовые цвета темы — родитель передаёт уже разрешённые строки (без индексации `colors[key]` в этом файле). */
export type PaidServicesPromotionServiceRowTextPaint = {
  titleColor: string;
  priceColor: string;
  descriptionColor: string;
  badgeBackgroundColor: string;
  badgeTextColor: string;
};

export type PaidServicesPromotionServiceRowPaint = PaidServicesPromotionServiceRowTextPaint & {
  iconBoxBackgroundColor: string;
};

export function createPaidServicesPromotionServiceRowStyles(paint: PaidServicesPromotionServiceRowPaint) {
  return StyleSheet.create({
    root: {
      width: '100%',
    },
    mainRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: s(10),
    },
    iconBox: {
      width: s(36),
      height: s(36),
      borderRadius: ms(10),
      backgroundColor: paint.iconBoxBackgroundColor,
      alignItems: 'center',
      justifyContent: 'center',
    },
    titleBlock: {
      flex: 1,
      minWidth: 0,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: s(6),
    },
    titleFlex: {
      flexShrink: 1,
      fontSize: ms(14),
      lineHeight: vs(14),
    },
    titleText: {
      color: paint.titleColor,
    },
    badge: {
      paddingHorizontal: s(8),
      paddingVertical: vs(2),
      borderRadius: 999,
      backgroundColor: paint.badgeBackgroundColor,
    },
    badgeText: {
      color: paint.badgeTextColor,
      fontSize: ms(14),
      lineHeight: vs(14),
    },
    price: {
      marginTop: vs(2),
      color: paint.priceColor,
      fontSize: ms(16),
      lineHeight: vs(16),

    },
    switchWrap: {
      paddingTop: vs(2),
    },
    description: {
      marginTop: vs(8),
      marginLeft: s(46),
      fontSize: ms(14),
      lineHeight: vs(14),
      color: paint.descriptionColor,
      fontWeight: 'light',
    },
  });
}
