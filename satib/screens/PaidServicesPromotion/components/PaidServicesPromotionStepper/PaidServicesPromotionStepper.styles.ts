import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

const CIRCLE = s(32);
const TRACK_HEIGHT = 2;
const JUNCTION_MARK_HEIGHT = vs(28);
const TRACK_VERTICAL_OFFSET = CIRCLE / 2 - TRACK_HEIGHT / 2;

export function createPaidServicesPromotionStepperStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: vs(16),
    },
    step1Column: {
      alignItems: 'center',
      width: s(112),
      flexShrink: 0,
    },
    step2Column: {
      alignItems: 'center',
      width: s(40),
      flexShrink: 0,
      paddingTop: 0,
    },
    circleActive: {
      width: CIRCLE,
      height: CIRCLE,
      borderRadius: CIRCLE / 2,
      backgroundColor: colors.iconBackgroundDark,
      alignItems: 'center',
      justifyContent: 'center',
    },
    circleActiveText: {
      color: colors.foregroundContrasting,
      fontSize: ms(14),
      fontWeight: '700',
    },
    circleIdle: {
      width: CIRCLE,
      height: CIRCLE,
      borderRadius: CIRCLE / 2,
      backgroundColor: colors.borderSubtle,
      alignItems: 'center',
      justifyContent: 'center',
    },
    circleIdleText: {
      color: colors.foregroundSubdued,
      fontSize: ms(14),
      fontWeight: '600',
    },
    step1Subtitle: {
      marginTop: vs(8),
      textAlign: 'center',
      color: colors.foregroundRegular,
      fontSize: ms(13),
      lineHeight: vs(18),
    },
    trackWrap: {
      flex: 1,
      height: CIRCLE,
      justifyContent: 'flex-start',
      paddingTop: TRACK_VERTICAL_OFFSET,
      marginHorizontal: s(4),
      position: 'relative',
    },
    trackLineRow: {
      flexDirection: 'row',
      height: TRACK_HEIGHT,
      width: '100%',
    },
    trackDone: {
      flex: 1,
      height: TRACK_HEIGHT,
      backgroundColor: colors.foregroundRegular,
    },
    trackTodo: {
      flex: 1,
      height: TRACK_HEIGHT,
      backgroundColor: colors.borderSubtle,
    },
    junctionMark: {
      position: 'absolute',
      left: '50%',
      width: 0,
      height: JUNCTION_MARK_HEIGHT,
      marginLeft: -s(1),
      top: TRACK_VERTICAL_OFFSET + TRACK_HEIGHT / 2 - JUNCTION_MARK_HEIGHT / 2,
      borderLeftWidth: s(2),
      borderLeftColor: colors.highlightPrimary,
      borderStyle: 'dashed',
    },
  });
}
