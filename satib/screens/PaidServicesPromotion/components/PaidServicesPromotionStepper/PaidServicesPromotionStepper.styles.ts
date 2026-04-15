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
      justifyContent: 'flex-start',
      marginBottom: vs(16),
      alignItems: 'center',
    },
    step1Column: {
      width: 40,
      height: 40,
    },
    step2Column: {
      width: 40,
      height: 40,
    },
    circleActive: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 9999,
      backgroundColor: '#969DA3',
      position: 'relative'
    },
    circleActiveText: {
      color: colors.foregroundContrasting,
      fontSize: ms(18),
    },
    circleIdle: {
      width: CIRCLE,
      height: CIRCLE,
      borderRadius: CIRCLE / 2,
      backgroundColor: '#e4e4e4',
      alignItems: 'center',
      justifyContent: 'center',
    },
    circleIdleText: {
      color: colors.foregroundSubdued,
    },
    step1Subtitle: {
      marginTop: vs(8),
      textAlign: 'center',
      color: colors.foregroundRegular,
      fontSize: ms(13),
      lineHeight: vs(18),
    },
    trackWrap: {
      // flex: 1,
      height: CIRCLE,
      justifyContent: 'flex-start',
      paddingTop: TRACK_VERTICAL_OFFSET,
      marginHorizontal: s(4),
      position: 'relative',
    },
    trackLineRow: {
      flexDirection: 'row',
      height: TRACK_HEIGHT,
      width: '60%',
      minWidth: vs(92),
      marginHorizontal: vs(12)
    },
    trackDone: {
      flex: 0.4,
      height: TRACK_HEIGHT,
      backgroundColor: colors.foregroundRegular,
    },
    trackTodo: {
      flex: 0.6,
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
