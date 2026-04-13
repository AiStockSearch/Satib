import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { StyleSheet, Text as RNText, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import { FONT_FAMILY } from '@/constants/fontFamily';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { withRuntimeSafeBlock } from '@/core/runtime';

import type { ProfileSummaryProps } from './ProfileSummary.types';

function toIcon(name: unknown): React.ComponentProps<typeof SymbolView>['name'] {
  return name as React.ComponentProps<typeof SymbolView>['name'];
}

function createProfileSummaryStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    wrap: {
      justifyContent: 'center',
      flex: 1,
    },
    name: {
      fontSize: ms(16),
      letterSpacing: 0.2,
      lineHeight: vs(18),
      color: colors.profileNameOnCanvas,
    },
    ratingRow: {
      marginTop: vs(2),
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(6),
    },
    ratingLine: {
      flexShrink: 1,
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
    },
    ratingText: {
      fontSize: ms(14),
      lineHeight: vs(16),
      fontFamily: FONT_FAMILY.interRegular,
    },
    ratingValue: {
      color: colors.profileRatingValue,
      fontWeight: '500',
    },
    reviewsLine: {
      color: colors.profileReviewsMuted,
      fontWeight: '500',
    },
    starsOuter: {
      position: 'relative',
      overflow: 'hidden',
      height: s(18),
    },
    starsRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    starsOverlay: {
      position: 'absolute',
      left: 0,
      top: 0,
      overflow: 'hidden',
      height: s(18),
    },
    starCell: {
      marginRight: -s(1),
    },
    starCellLast: {
      marginRight: 0,
    },
  });
}

const ProfileSummaryBase = memo(function ProfileSummary({
  name,
  rating,
  reviewsCount,
  testID = 'settings-profile-summary',
}: ProfileSummaryProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createProfileSummaryStyles(theme.colors), [theme.colors]);
  const filledStarTint = theme.colors.profileRatingStarFilled;
  const emptyStarTint = theme.colors.profileRatingStarEmpty;
  const starIcon = useMemo(
    () => toIcon({ ios: 'star.fill', android: 'star', web: 'star' }),
    []
  );

  const starSize = s(19);
  const starsCount = 5;
  const clampRating = Math.min(Math.max(rating, 0), 5);
  const fillRatio = starsCount <= 0 ? 0 : clampRating / starsCount;
  const starGap = -s(1);
  const totalStarsWidth = starSize * starsCount + starGap * (starsCount - 1);
  const ratingLabel = Number.isFinite(rating) ? rating.toFixed(1) : '0.0';

  return (
    <View style={styles.wrap} testID={testID}>
      <Typography variant='body' weight='semibold' style={styles.name}>
        {name}
      </Typography>

      <View style={styles.ratingRow}>
        <View style={[styles.starsOuter, { width: totalStarsWidth }]}>
          <View style={styles.starsRow}>
            {Array.from({ length: starsCount }).map((_, idx) => (
              <View
                // eslint-disable-next-line react/no-array-index-key
                key={idx}
                style={idx < starsCount - 1 ? styles.starCell : styles.starCellLast}
              >
                <SymbolView name={starIcon} size={starSize} tintColor={emptyStarTint} />
              </View>
            ))}
          </View>

          <View style={[styles.starsOverlay, { width: totalStarsWidth * fillRatio }]}>
            <View style={styles.starsRow}>
              {Array.from({ length: starsCount }).map((_, idx) => (
                <View
                  // eslint-disable-next-line react/no-array-index-key
                  key={idx}
                  style={idx < starsCount - 1 ? styles.starCell : styles.starCellLast}
                >
                  <SymbolView name={starIcon} size={starSize} tintColor={filledStarTint} />
                </View>
              ))}
            </View>
          </View>
        </View>

        <RNText style={styles.ratingLine}>
          <RNText style={[styles.ratingText, styles.ratingValue]}>{`${ratingLabel}\u00a0\u00a0`}</RNText>
          <RNText style={[styles.ratingText, styles.reviewsLine]}>{`${reviewsCount} отзывов`}</RNText>
        </RNText>
      </View>
    </View>
  );
});

export const ProfileSummary = withRuntimeSafeBlock(ProfileSummaryBase, {
  blockName: 'ProfileSummary',
});
