import { StyleSheet } from 'react-native';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

export function createListingWizardStep0Styles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      flex: 1,
      paddingHorizontal: s(16),
      paddingTop: vs(10),
      gap: vs(14),
      backgroundColor:  colorsConstants.mainColor.background,
    },
    /** Тот же вертикальный шаг, что у блока категорий в CategoryFilters (`rowBlock` gap). */
    categoryFields: {
      gap: s(8),
    },
    charCount: {
      alignSelf: 'flex-end',
      fontSize: ms(12),
      color: colorsConstants.footerLink.text,
    },
    retryButtonWrap: {
      flexDirection: 'row',
      gap: vs(8),
      position:'relative',
    },
    retryBox: {
      paddingVertical: vs(8),
      gap: vs(8),
      position: 'absolute',
      top: 20,
      left: 20,
      right: 20,
      padding:10,
      borderRadius: ms(10),
      backgroundColor: colorsConstants.footerLink.background,
      borderWidth: 2,
      borderColor: colorsConstants.footerLink.text,
    },
    retryBtn: {
      alignSelf: 'flex-start',
      paddingVertical: vs(10),
      paddingHorizontal: s(14),
      borderRadius: ms(10),
      backgroundColor: colorsConstants.footerLink.background,
    },
    retryText: {
      fontSize: ms(14),
      fontWeight: '600',
      color: colorsConstants.footerLink.text,
    },
    treeErrorDescription: {
      color: colorsConstants.dangerPrimary.text,
      fontSize: ms(14),
    },
    titleInputRow: {
      minHeight: vs(50),
      alignItems: 'flex-start',
      paddingTop: vs(10),
    },
    titleInput: {
      minHeight: vs(80),
      color: colorsConstants.mainColor.text,
      fontSize: ms(14),
      fontWeight: '500',
      letterSpacing: 0.2,
      lineHeight: ms(18),
    },
    modalCard: {
      maxHeight: '88%',
      backgroundColor: colorsConstants.footerLink.background,
      borderTopLeftRadius: ms(16),
      borderTopRightRadius: ms(16),
      overflow: 'hidden',
    },
    modalList: {
      paddingBottom: vs(16),
    },
    modalRow: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colorsConstants.footerLink.text,
    },
  });
}
