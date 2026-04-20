import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { colors as colorConstants } from '@/constants/Colors';
type Params = {
  gridItemWidth: number;
};

export function createMediaDocumentsWizardStyles(colors: AppRestyleTheme['colors'], params: Params) {
  return StyleSheet.create({
    scrollContent: {
      flexGrow: 1,
      paddingBottom: vs(12) + vs(120),
      backgroundColor: colorConstants.mainColor.background,
    },
    root: {
      flex: 1,
      paddingHorizontal: s(16),
      paddingTop: vs(10),
      paddingBottom: vs(12),
      gap: vs(10),
    },
    title: {
      color: colorConstants.mainColor.text,
      textAlign: 'center',
    },
    hint: {
      color: colorConstants.footerLink.text,
      textAlign: 'center',
    },
    dashedCard: {
      borderRadius: ms(16),
      borderWidth: ms(1),
      borderStyle: 'dashed',
      borderColor: colorConstants.footerLink.text,
      backgroundColor: colorConstants.footerLink.background,
      paddingVertical: vs(18),
      paddingHorizontal: s(16),
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(6),
    },
    dashedCardVideo: {
      borderColor: colorConstants.footerLink.text,
    },
    dashedCardFill: {
      flex: 1,
    },
    dashedTitle: {
      color: colorConstants.mainColor.text,
      textAlign: 'center',
    },
    dashedTitleGrid: {
      color: colorConstants.mainColor.text,
      textAlign: 'center',
      fontSize: ms(14),
      lineHeight: ms(14),
    },
    dashedSub: {
      color: colorConstants.footerLink.text,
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
      backgroundColor: colorConstants.mainColor.background,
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
      top: s(3),
      right: s(3),
      zIndex: 1000,
      width: s(24),
      height: s(24),
      borderRadius: ms(24999),
      backgroundColor: colorConstants.footerLink.background,
      alignItems: 'center',
      justifyContent: 'center',
      // paddingHorizontal: s(6),
    },
    gridItemRemoveIcon: {
      color: '#FFFFFF',
      fontSize: ms(24),
      top: 2,
      left: 0,
      lineHeight: ms(24),
      textAlign: 'center',
    },
    gridItemCoverBadge: {
      position: 'absolute',
      left: s(6),
      bottom: s(6),
      height: s(20),
      minWidth: s(20),
      borderRadius: ms(12),
      backgroundColor: colorConstants.avatarUploadPickerBackdrop,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: s(8),
    },
    gridItemCoverBadgeText: {
      color: colorConstants.badge.text,
      fontSize: ms(10),
      lineHeight: ms(12),
      textAlign: 'center',
    },
    gridItemRemoveText: {
      color: colorConstants.mainColor.text,
      fontSize: ms(12),
    },
    gridAddTile: {
      borderWidth: ms(1),
      borderStyle: 'solid',
      borderColor: colorConstants.external.text,
      backgroundColor: colorConstants.footerLink.background,
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(8),
    },
    gridAddIconCircle: {
      width: s(44),
      height: s(44),
      borderRadius: ms(44),
      borderWidth: ms(1),
      borderColor: colorConstants.dangerPrimary.text,
      alignItems: 'center',
      justifyContent: 'center',
    },
    gridAddText: {
      color: colorConstants.external.text,
      textAlign: 'center',
      fontSize: ms(12),
      lineHeight: ms(12),
    },

    sectionTitle: {
      color: colorConstants.mainColor.text,
    },
    videoList: {
      gap: vs(8),
    },
    videoListCard: {
      borderWidth: ms(1),
      borderColor: colorConstants.dangerPrimary.text,
    },
    videoRow: {
      borderRadius: ms(14),
      paddingVertical: vs(12),
      paddingHorizontal: s(14),
      backgroundColor: colorConstants.footerLink.background,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    videoRowLabel: {
      color: colorConstants.mainColor.text,
      flex: 1,
      marginRight: s(10),
    },
    modalBackdrop: {
      flex: 1,
      justifyContent: 'flex-end',
      backgroundColor: colorConstants.avatarUploadPickerBackdrop,
    },
    modalCard: {
      borderTopLeftRadius: ms(18),
      borderTopRightRadius: ms(18),
      padding: s(12),
      gap: s(8),
      backgroundColor: colorConstants.footerLink.background,
    },
    modalCloseRow: {
      alignSelf: 'flex-end',
      paddingVertical: s(4),
    },
    modalCloseText: {
      color: colorConstants.external.text,
    },
    modalAction: {
      minHeight: s(48),
      borderRadius: ms(10),
      justifyContent: 'center',
      paddingHorizontal: s(14),
      backgroundColor: colorConstants.mainColor.background,
    },
  });
}

