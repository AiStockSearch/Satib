import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export function createCreateReviewModalStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      borderRadius: ms(16),
      width: '100%',
    },
    subtitle: {
      marginTop: vs(4),
      color: colors.modalSubtitleText,
      fontSize: s(14),
      letterSpacing: s(-0.01),
      lineHeight: s(14),
    },
    ratingLabel: {
      marginTop: vs(12),
      marginBottom: vs(6),
      color: colors.modalBodyText,
    },
    starsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(8),
    },
    starBtn: {
      padding: s(4),
      minWidth: s(44),
      minHeight: s(44),
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: ms(8),
    },
    starGlyphOn: {
      fontSize: ms(32),
      lineHeight: ms(36),
      color: colors.profileRatingStarFilled,
      textAlign: 'center',
    },
    starGlyphOff: {
      fontSize: ms(32),
      lineHeight: ms(36),
      color: colors.modalMutedText,
      textAlign: 'center',
    },
    commentLabel: {
      marginTop: vs(14),
      marginBottom: vs(6),
      color: colors.modalBodyText,
    },
  });
}

export type CreateReviewModalStyles = ReturnType<typeof createCreateReviewModalStyles>;
