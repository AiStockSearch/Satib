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
    dotActive: {
      backgroundColor: colors.modalTitleText,
    },
    body: {
      textAlign: 'left',
      color: colors.modalMetaMuted,
      fontSize: ms(14),
      lineHeight: ms(18),
      marginBottom: vs(14),
    },
  });
}
