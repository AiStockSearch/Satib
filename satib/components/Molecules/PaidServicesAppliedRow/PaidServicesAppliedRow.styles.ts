import { StyleSheet } from 'react-native';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createPaidServicesAppliedRowStyles(theme: AppRestyleTheme) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      width: '100%',
    },
    label: {
      flexShrink: 0,
      color: theme.colors.foregroundRegular,
      fontSize: ms(14),
      lineHeight: vs(18),
      marginRight: s(8),
    },
    leader: {
      flex: 1,
      minWidth: s(12),
      marginHorizontal: s(8),
      marginBottom: vs(4),
      minHeight: vs(18),
      alignSelf: 'stretch',
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.borderSubtle,
      borderStyle: 'dashed',
    },
    value: {
      flexShrink: 0,
      color: theme.colors.foregroundRegular,
      fontSize: ms(14),
      lineHeight: vs(18),
    },
    check: {
      flexShrink: 0,
      color: theme.colors.foregroundSuccess,
      fontSize: ms(14),
      lineHeight: vs(18),
    },
  });
}
