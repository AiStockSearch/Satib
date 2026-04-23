import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { colors as colorConstants } from '@/constants/Colors';

export function createMapsSelectWizardStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      flex: 1,
    },
    searchOverlay: {
      position: 'absolute',
      left: s(10),
      right: s(10),
      zIndex: 2,
    },
    searchWrap: {
      zIndex: 2,
      flexDirection: 'row',
      gap: s(10),
    },
    suggestionsList: {
      maxHeight: vs(180),
      borderRadius: ms(12),
      backgroundColor: colors.backgroundSurface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.borderSubtle,
    },
    suggestionRow: {
      paddingVertical: vs(10),
      paddingHorizontal: s(12),
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.borderSubtle,
    },
    suggestionPrimary: {
      fontSize: ms(15),
      color: colors.mapPickerTextPrimary,
      fontWeight: '600',
    },
    suggestionSecondary: {
      marginTop: vs(2),
      fontSize: ms(13),
      color: colors.mapPickerTextSecondary,
    },
    mapWrap: {
      flex: 1,
    },
    map: {
      flex: 1,
    },
    myLocationBtn: {
      position: 'absolute',
      right: s(12),
      bottom: s(172),
      width: s(44),
      height: s(44),
      borderRadius: ms(22),
      borderWidth: StyleSheet.hairlineWidth,
      alignItems: 'center',
      justifyContent: 'center',
    },
    myLocationGlyph: {
      fontSize: ms(18),
      fontWeight: '700',
      color: colors.mapPickerTextPrimary,
    },
    loadingHint: {
      fontSize: ms(13),
      color: colors.mapPickerTextMuted,
    },
    searchFieldWrap: {
      paddingVertical: vs(10),
      paddingHorizontal: s(10),
      backgroundColor: colorConstants.mainColor.background,
      borderRadius: ms(10),
      flex: 1,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colorConstants.footerLink.text,
    },
    searchInput: {
      flex: 1,
      flexWrap: 'wrap',
      fontSize: ms(14),
      lineHeight: ms(18),
      padding: 0,
      margin: 0,
      color: colorConstants.mainColor.text,
    },
    addressOpenBtn: {
      backgroundColor: colorConstants.mainColor.background,
      borderColor: colorConstants.footerLink.text,
      width: s(44),
      height: s(44),
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: ms(10),
      borderWidth: StyleSheet.hairlineWidth,
    },
    addressChipsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: s(8),
      marginTop: vs(8),
    },
    addressChip: {
      maxWidth: '100%',
      paddingVertical: vs(6),
      paddingHorizontal: s(10),
      borderRadius: ms(20),
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.borderSubtle,
      backgroundColor: colorConstants.mainColor.background,
    },
    addressChipLabel: {
      fontSize: ms(11),
      color: colors.mapPickerTextSecondary,
    },
    addressChipValue: {
      marginTop: vs(2),
      fontSize: ms(13),
      fontWeight: '600',
      color: colors.mapPickerTextPrimary,
    },
    addressModalCard: {
      width: '100%',
      borderRadius: ms(16),
      paddingHorizontal: s(12),
      paddingBottom: vs(8),
      backgroundColor: colors.backgroundSurface,
    },
    addressModalSubtitle: {
      marginTop: vs(4),
      marginBottom: vs(10),
      paddingHorizontal: s(4),
      fontSize: ms(13),
      lineHeight: ms(19),
      color: colors.body,
      opacity: 0.92,
    },
    addressModalActions: {
      gap: vs(10),
      marginTop: vs(12),
    },
    addressModalFieldsScroll: {
      flexGrow: 0,
    },
    addressModalScrollContent: {
      flexGrow: 1,
      paddingBottom: vs(8),
    },
  });
}

