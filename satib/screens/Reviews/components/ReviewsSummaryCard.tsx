import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { ReviewsDistributionItem } from '../Reviews.types';

type ReviewsSummaryCardProps = {
  averageRatingText: string;
  summarySubtitle: string;
  reviewsCountLabel: string;
  summaryHint: string;
  distribution: ReviewsDistributionItem[];
};

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      borderRadius: 12,
      backgroundColor: colors.settingsCardSurface,
      paddingHorizontal: s(12),
      paddingTop: vs(10),
      paddingBottom: vs(10),
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.settingsCardBorder,
    },
    title: {
      color: colors.advertisementListItemSecondary,
    },
    contentRow: {
      marginTop: vs(8),
      flexDirection: 'row',
      gap: s(10),
    },
    left: {
      width: s(84),
    },
    avg: {
      color: colors.profileRatingValue,
      fontSize: 30,
      lineHeight: 34,
    },
    muted: {
      marginTop: vs(2),
      color: colors.profileReviewsMuted,
    },
    right: {
      flex: 1,
      gap: vs(4),
      paddingTop: vs(4),
    },
    distRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(6),
    },
    distLabel: {
      width: s(22),
      color: colors.advertisementListItemSecondary,
    },
    track: {
      flex: 1,
      height: 4,
      borderRadius: 999,
      backgroundColor: colors.profileRatingStarEmpty,
      overflow: 'hidden',
    },
    fill: {
      height: '100%',
      backgroundColor: colors.advertisementPromoteCtaBg,
    },
    distPercent: {
      width: s(40),
      flexShrink: 0,
      textAlign: 'right',
      color: colors.advertisementListItemSecondary,
    },
    hintWrap: {
      marginTop: vs(10),
      borderRadius: 8,
      backgroundColor: colors.notificationFeedTrayNeutral,
      paddingVertical: vs(8),
      paddingHorizontal: s(10),
    },
    hintText: {
      color: colors.profileReviewsMuted,
    },
  });
}

export const ReviewsSummaryCard = memo(function ReviewsSummaryCard({
  averageRatingText,
  summarySubtitle,
  reviewsCountLabel,
  summaryHint,
  distribution,
}: ReviewsSummaryCardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.card} testID='reviews-summary-card'>
      <Typography variant='caption' weight='regular' style={styles.title}>
        {summarySubtitle}
      </Typography>

      <View style={styles.contentRow}>
        <View style={styles.left}>
          <Typography variant='title' weight='bold' style={styles.avg}>
            {averageRatingText}
          </Typography>
          <Typography variant='caption' weight='regular' style={styles.muted}>
            {reviewsCountLabel}
          </Typography>
        </View>

        <View style={styles.right}>
          {distribution.map((row) => (
            <View key={row.stars} style={styles.distRow}>
              <Typography variant='caption' weight='regular' style={styles.distLabel}>
                {row.stars}★
              </Typography>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${row.percent}%` }]} />
              </View>
              <Typography variant='caption' weight='regular' style={styles.distPercent}>
                {row.percent}%
              </Typography>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.hintWrap}>
        <Typography variant='caption' weight='regular' style={styles.hintText}>
          {summaryHint}
        </Typography>
      </View>
    </View>
  );
});
