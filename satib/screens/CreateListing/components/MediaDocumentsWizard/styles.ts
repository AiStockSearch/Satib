import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { HOME_HEADER_CHROME_BG } from '@/constants/homeHeaderChrome';

type Params = {
  gridItemWidth: number;
};

export function createMediaDocumentsWizardStyles(colors: AppRestyleTheme['colors'], params: Params) {
  return StyleSheet.create({
    scrollContent: {
      flexGrow: 1,
      paddingBottom: vs(12) + vs(120),
      backgroundColor: HOME_HEADER_CHROME_BG,
    },
    root: {
      flex: 1,
      paddingHorizontal: s(16),
      paddingTop: vs(10),
      paddingBottom: vs(12),
      gap: vs(10),
    },
    title: {
      color: colors.figmaTextPrimary,
      textAlign: 'center',
    },
    hint: {
      color: colors.figmaTextSecondary,
      textAlign: 'center',
    },
    dashedCard: {
      borderRadius: ms(16),
      borderWidth: ms(1),
      borderStyle: 'dashed',
      borderColor: colors.figmaTextTertiary,
      backgroundColor: colors.figmaBgTertiary,
      paddingVertical: vs(18),
      paddingHorizontal: s(16),
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(6),
    },
    dashedCardVideo: {
      borderColor: colors.highlightPrimary,
    },
    dashedCardFill: {
      flex: 1,
    },
    dashedTitle: {
      color: colors.figmaTextPrimary,
      textAlign: 'center',
    },
    dashedTitleGrid: {
      color: colors.figmaTextPrimary,
      textAlign: 'center',
      fontSize: ms(14),
      lineHeight: ms(14),
    },
    dashedSub: {
      color: colors.figmaTextSecondary,
      textAlign: 'center',
    },

    gridWrap: {
      flex: 1,
    },
    gridContent: {
      paddingBottom: vs(12),
    },
    gridItem: {
      width: params.gridItemWidth,
      aspectRatio: 1,
      borderRadius: ms(12),
      overflow: 'hidden',
      margin: s(4),
      backgroundColor: colors.figmaBgTertiary,
    },
    gridItemImage: {
      width: '100%',
      height: '100%',
    },
    gridItemCoverInset: {
      flex: 1,
      padding: s(6),
    },
    gridItemCoverImage: {
      width: '100%',
      height: '100%',
      borderRadius: ms(10),
      overflow: 'hidden',
    },
    gridItemRemove: {
      position: 'absolute',
      top: s(6),
      right: s(6),
      minWidth: s(24),
      height: s(24),
      borderRadius: ms(24),
      backgroundColor: colors.modalSheetCanvasBg,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: s(6),
    },
    gridItemRemoveText: {
      color: colors.figmaTextPrimary,
      fontSize: ms(12),
    },
    gridAddTile: {
      borderWidth: ms(1),
      borderStyle: 'solid',
      borderColor: colors.highlightPrimary,
      backgroundColor: colors.figmaBgTertiary,
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(8),
    },
    gridAddIconCircle: {
      width: s(44),
      height: s(44),
      borderRadius: ms(44),
      borderWidth: ms(1),
      borderColor: colors.highlightPrimary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    gridAddText: {
      color: colors.highlightPrimary,
      textAlign: 'center',
      fontSize: ms(14),
      lineHeight: ms(16),
    },

    sectionTitle: {
      color: colors.figmaTextPrimary,
    },
    videoList: {
      gap: vs(8),
    },
    videoListCard: {
      borderWidth: ms(1),
      borderColor: colors.highlightPrimary,
    },
    videoRow: {
      borderRadius: ms(14),
      paddingVertical: vs(12),
      paddingHorizontal: s(14),
      backgroundColor: colors.figmaBgTertiary,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    videoRowLabel: {
      color: colors.figmaTextPrimary,
      flex: 1,
      marginRight: s(10),
    },
    modalBackdrop: {
      flex: 1,
      justifyContent: 'flex-end',
      backgroundColor: colors.avatarUploadPickerBackdrop,
    },
    modalCard: {
      borderTopLeftRadius: ms(18),
      borderTopRightRadius: ms(18),
      padding: s(12),
      gap: s(8),
      backgroundColor: colors.avatarUploadPickerCard,
    },
    modalCloseRow: {
      alignSelf: 'flex-end',
      paddingVertical: s(4),
    },
    modalCloseText: {
      color: colors.avatarUploadPickerLink,
    },
    modalAction: {
      minHeight: s(48),
      borderRadius: ms(10),
      justifyContent: 'center',
      paddingHorizontal: s(14),
      backgroundColor: colors.avatarUploadPickerRow,
    },
  });
}

