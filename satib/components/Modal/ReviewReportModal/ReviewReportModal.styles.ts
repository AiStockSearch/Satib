import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, vs } from '@/utils/scale';

export function createReviewReportModalStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      borderRadius: ms(16),
      width: '100%',
    },
    sectionTitle: {
      color: colors.modalPromoHeadline,
      fontSize: ms(14),
      fontWeight: 'regular',
      marginBottom: vs(8),
    },
    reasonsWrap: {
      gap: vs(2),
    },
    validationHint: {
      marginTop: vs(6),
      color: colors.modalPromoSubline,
    },
    commentWrap: {
      marginTop: vs(8),
      marginBottom: vs(8),
    },
    cancelButtonWrap: {
      marginTop: vs(8),
    },
  });
}
