import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

export function createSearchableModalStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      width: '100%',
      alignSelf: 'center',
      borderTopLeftRadius: ms(20),
      borderTopRightRadius: ms(20),
    },
    searchInput: {
      minHeight: vs(40),
      backgroundColor: colors.modalSearchInputBg,
      borderRadius: ms(10),
      paddingHorizontal: s(14),
      marginBottom: vs(10),
      color: colors.modalSearchInputText,
      fontSize: ms(14),
    },
    listContent: {
      gap: vs(10),
      paddingBottom: vs(28),
      flexGrow:1,
    },
    list: {
      flexGrow: 0,
      minHeight: vs(120),
    },
    sectionTitle: {
      color: colors.modalListSectionLabel,
      fontSize: ms(12),
      marginTop: vs(6),
      marginBottom: vs(4),
      paddingHorizontal: s(4),
    },
    optionRowWrap: {
      borderRadius: ms(10),
      overflow: 'hidden',
    },
    optionRowSelected: {
      backgroundColor: colorsConstants.footerLink.background,
    },
    optionRowDisabled: {
      opacity: 0.55,
    },
    centerState: {
      minHeight: vs(84),
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: s(8),
    },
    stateText: {
      color: colors.modalListSectionLabel,
      fontSize: ms(13),
    },
    retryButton: {
      marginTop: vs(8),
      minHeight: vs(34),
      borderRadius: ms(10),
      backgroundColor: colors.modalRowPressedBg,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: s(12),
    },
    retryText: {
      color: colors.modalBodyText,
      fontSize: ms(13),
      fontWeight: '700',
    },
  });
}

