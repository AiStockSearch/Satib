import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createPaymentMethodModalStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      width: '100%',
      alignSelf: 'center',
      borderTopLeftRadius: ms(20),
      borderTopRightRadius: ms(20),
      paddingTop: vs(8),
      paddingBottom: vs(8),
      paddingHorizontal: s(2),
      position: 'relative',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    closeButton: {
      paddingHorizontal: s(8),
      position: 'absolute',
      right: s(2),
      top: vs(4),
      zIndex: 2,
      paddingVertical: vs(4),
    },
    closeText: {
      color: colors.modalLinkText,
      fontSize: ms(12),
      fontWeight: '500',
    },
    title: {
      color: colors.modalTitleText,
      fontSize: ms(16),
      fontWeight: '700',
      marginBottom: vs(12),
    },
    list: {
      gap: vs(4),
      marginBottom: vs(8),
    },
    row: {
      minHeight: vs(38),
      borderRadius: ms(12),
      borderWidth: 1.5,
      borderColor: colors.paymentSheetBorder,
      backgroundColor: colors.paymentSheetSurface,
      paddingHorizontal: s(16),
      flexDirection: 'row',
      alignItems: 'center',
    },
    rowSelected: {
      borderColor: colors.paymentCtaBg,
      borderWidth: 1,
    },
    rowDisabled: {
      opacity: 0.45,
    },
    methodIcon: {
      width: s(26),
      height: s(26),
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: s(10),
    },
    rowContent: {
      flex: 1,
      marginRight: s(10),
    },
    rowTitle: {
      color: colors.paymentPrimaryText,
      fontSize: ms(14),
      fontWeight: '500',
      lineHeight: vs(14),
    },
    rowDescription: {
      color: colors.paymentSecondaryText,
      fontSize: ms(12),
      fontWeight: '400',
      lineHeight: vs(14),
    },
    radioOuter: {
      width: s(20),
      height: s(20),
      borderRadius: s(7),
      borderWidth: 1,
      borderColor: colors.paymentCtaBg,
      justifyContent: 'center',
      alignItems: 'center',
    },
    radioOuterSelected: {
      borderColor: colors.paymentCtaBg,
    },
    radioInner: {
      width: s(12),
      height: s(12),
      borderRadius: s(10),
      backgroundColor: colors.paymentCtaBg,
    },
    bonusRow: {
      minHeight: vs(38),
      borderRadius: ms(10),
      borderWidth: 2,
      borderColor: colors.paymentSheetBorder,
      backgroundColor: colors.paymentSheetSurface,
      paddingHorizontal: s(12),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: vs(12),
    },
    bonusLabel: {
      color: colors.paymentPrimaryText,
      fontSize: ms(14),
      fontWeight: '500',
      flex: 1,
      marginRight: s(8),
    },
    payButton: {
      borderRadius: ms(10),
      minHeight: vs(38),
      backgroundColor: colors.paymentCtaBg,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 2,
    },
    payButtonText: {
      color: colors.paymentCtaLabel,
      fontSize: ms(14),
      fontWeight: '700',
    },
  });
}
