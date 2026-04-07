import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createCreateListingStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.backgroundRegular,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: s(12),
      paddingVertical: vs(10),
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.borderSubtle,
    },
    headerBack: {
      paddingVertical: vs(8),
      paddingHorizontal: s(8),
      marginRight: s(4),
    },
    headerChevron: {
      fontSize: ms(28),
      lineHeight: ms(32),
      color: colors.highlightPrimary,
      fontWeight: '400',
    },
    headerTitle: {
      flex: 1,
      fontSize: ms(17),
      fontWeight: '600',
      color: colors.foregroundRegular,
    },
    list: {
      flex: 1,
    },
    listContent: {
      flexGrow: 1,
    },
    page: {
      flex: 1,
    },
    pageFill: {
      flex: 1,
    },
    ctaDockOuter: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(12),
      paddingHorizontal: s(16),
      paddingVertical: vs(14),
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.borderSubtle,
      backgroundColor: colors.backgroundRegular,
    },
    footerBtn: {
      flex: 1,
      borderRadius: ms(10),
      paddingVertical: vs(14),
      alignItems: 'center',
      justifyContent: 'center',
    },
    footerBtnSecondary: {
      backgroundColor: colors.authStubCtaBg,
      opacity: 0.85,
    },
    footerBtnPrimary: {
      backgroundColor: colors.authStubCtaBg,
    },
    footerBtnText: {
      color: colors.authStubCtaLabel,
      fontWeight: '700',
      fontSize: ms(16),
    },
    ctaDock: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      paddingHorizontal: s(10),
      paddingVertical: vs(10),
      marginHorizontal: s(14),
      marginBottom: vs(14),
      borderRadius: ms(12),
      backgroundColor: colors.backgroundSurface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.borderSubtle,
    },
    ctaDockRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(12),
    },
    ctaDockSingle: {
      width: '100%',
    },
  });
}
