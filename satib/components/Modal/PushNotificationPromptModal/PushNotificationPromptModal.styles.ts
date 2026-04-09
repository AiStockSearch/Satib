import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, vs } from '@/utils/scale';

export function createPushNotificationPromptModalStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      gap: ms(10),
      borderRadius: ms(16),
      width: '100%',
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: ms(8),
    },
    title: {
      flex: 1,
      textAlign: 'left',
      fontSize: ms(18),
      fontWeight: 'bold',
      color: colors.modalTitleText,
    },
    pagerWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: ms(4),
      paddingTop: ms(2),
    },
    pagerBtn: {
      padding: ms(4),
      minWidth: ms(28),
      alignItems: 'center',
      justifyContent: 'center',
    },
    pagerBtnDisabled: {
      opacity: 0.35,
    },
    dotsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: ms(4),
    },
    dot: {
      width: ms(6),
      height: ms(6),
      borderRadius: ms(3),
      backgroundColor: colors.modalSectionSeparatorBg,
    },
    /** Пустой слот (например середина при 2 элементах) — точка не «ведёт» на элементы. */
    dotPlaceholder: {
      width: ms(5),
      height: ms(5),
      borderRadius: ms(3),
      backgroundColor: colors.modalSectionSeparatorBg,
      opacity: 0.45,
    },
    dotVisited: {
      backgroundColor: colors.modalStatusIconPositive,
      opacity: 0.5,
    },
    dotActive: {
      width: ms(8),
      height: ms(8),
      borderRadius: ms(4),
      backgroundColor: colors.modalStatusIconPositive,
      opacity: 1,
    },
    bodyWrap: {
      marginBottom: vs(14),
    },
    bodyWrapSeen: {
      borderLeftWidth: ms(3),
      borderLeftColor: colors.modalStatusIconPositive,
      paddingLeft: ms(10),
      borderRadius: ms(4),
    },
    body: {
      textAlign: 'left',
      color: colors.modalMetaMuted,
      fontSize: ms(14),
      lineHeight: ms(18),
    },
  });
}

