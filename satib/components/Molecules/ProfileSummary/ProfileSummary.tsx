import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';

import type { ProfileSummaryProps } from './ProfileSummary.types';

function toIcon(name: unknown): React.ComponentProps<typeof SymbolView>['name'] {
  return name as React.ComponentProps<typeof SymbolView>['name'];
}

export const ProfileSummary = memo(function ProfileSummary({
  name,
  rating,
  reviewsCount,
  testID = 'settings-profile-summary',
}: ProfileSummaryProps) {
  const scheme = useColorScheme();
  const bg = Colors[scheme].background;
  const starIcon = useMemo(
    () => toIcon({ ios: 'star.fill', android: 'star', web: 'star' }),
    []
  );

  const filledStarTint = 'rgba(241, 196, 50, 0.82)';
  const emptyStarTint = 'rgba(241, 196, 50, 0.20)';

  const starSize = s(19);
  const starGap = -s(1);
  const starsCount = 5;
  const clampRating = Math.min(Math.max(rating, 0), 5);
  const fillRatio = starsCount <= 0 ? 0 : clampRating / starsCount; // 0..1
  const totalStarsWidth = starSize * starsCount + starGap * (starsCount - 1);

  return (
    <View style={styles.wrap} testID={testID}>
      <Typography variant='body' weight='semibold' style={[styles.name, { color: scheme === 'dark' ? '#fff' : '#000' }]}>
        {name}
      </Typography>

      <View style={styles.ratingRow}>
        <View style={[styles.starsOuter, { width: totalStarsWidth }]}>
          <View style={styles.starsRow}>
            {Array.from({ length: starsCount }).map((_, idx) => (
              <View
                // eslint-disable-next-line react/no-array-index-key
                key={idx}
                style={{ marginRight: idx < starsCount - 1 ? starGap : 0 }}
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
                  style={{ marginRight: idx < starsCount - 1 ? starGap : 0 }}
                >
                  <SymbolView name={starIcon} size={starSize} tintColor={filledStarTint} />
                </View>
              ))}
            </View>
          </View>
        </View>

        <Typography variant='span' weight='medium' style={[styles.ratingText, { color: 'rgba(0,0,0,1)' }]}>
          {rating.toFixed(1)} &nbsp;
        </Typography>
        <Typography variant='span' weight='medium' style={[styles.ratingText, { color: 'rgba(0,0,0,0.45)' }]}>
          {reviewsCount} отзывов
        </Typography>
      </View>

      {/* чтобы фон “не прыгал” при светлой/тёмной теме */}
      <View style={[{ backgroundColor: bg, height: 0 }]} />
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    justifyContent:'center',
    flex: 1,
  },
  name: {
    fontSize: ms(16),
    letterSpacing: 0.2,
    lineHeight: vs(18),
  },
  ratingRow: {
    marginTop: vs(2),
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(6),
  },
  ratingText: {
    fontSize: ms(14),
    lineHeight: vs(16),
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
});

