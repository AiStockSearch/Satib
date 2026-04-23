import { Dimensions, StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

const publishConfirmSheetMaxHeight = Math.round(Dimensions.get('window').height * 0.48);

export function createPublishListingProgressModalStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      width: '100%',
      borderRadius: ms(18),
      backgroundColor: colorsConstants.mainColor.background,
      paddingHorizontal: s(16),
      paddingVertical: vs(16),
      gap: vs(12),
    },
    cardConfirmBottomSheet: {
      maxHeight: publishConfirmSheetMaxHeight,
    },
    title: {
      color: colorsConstants.mainColor.text,
      textAlign: 'center',
    },
    description: {
      color: colorsConstants.footerLink.text,
      textAlign: 'center',
    },
    actions: {
      flexDirection: 'row',
      gap: s(10),
    },
    actionButton: {
      flex: 1,
    },
    logContainer: {
      borderRadius: ms(12),
      borderWidth: ms(1),
      borderColor: colors.borderSubtle,
      backgroundColor: colorsConstants.mainColor.background,
      maxHeight: vs(260),
      paddingHorizontal: s(12),
      paddingVertical: vs(10),
      gap: vs(8),
    },
    errorSummaryBox: {
      borderRadius: ms(12),
      padding: s(12),
      backgroundColor: colorsConstants.mainColor.background,
      gap: vs(6),
    },
    errorSummaryLabel: {
      color: colors.foregroundSubdued,
      fontSize: ms(12),
    },
    errorSummaryValue: {
      color: colors.foregroundRegular,
      fontSize: ms(13),
    },
    logLine: {
      fontSize: ms(13),
      lineHeight: ms(18),
    },
    logLineInfo: {
      color: colors.foregroundSubdued,
    },
    logLineError: {
      color: colors.errorPrimary,
    },
    logLineSuccess: {
      color: colorsConstants.mainColor.text,
    },
  });
}
