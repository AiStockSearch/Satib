import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { ReviewsDistributionItem } from '../Reviews.types';

type ReviewsSummaryCardProps = {
  averageRatingText: string;
  summarySubtitle: string;
  /** Подпись под средним баллом: число отзывов (из API или мока). */
  reviewsCountLabel: string;
  summaryHint: string;
  distribution: ReviewsDistributionItem[];
};

export const ReviewsSummaryCard = memo(function ReviewsSummaryCard({
  averageRatingText,
  summarySubtitle,
  reviewsCountLabel,
  summaryHint,
  distribution,
}: ReviewsSummaryCardProps) {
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

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    backgroundColor: 'white',
    paddingHorizontal: s(12),
    paddingTop: vs(10),
    paddingBottom: vs(10),
  },
  title: {
    color: 'hsla(0, 0%, 0%, 0.7)',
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
    color: 'rgb(35,35,37)',
    fontSize: 30,
    lineHeight: 34,
  },
  muted: {
    marginTop: vs(2),
    color: 'hsla(0, 0%, 0%, 0.45)',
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
    color: 'hsla(0, 0%, 0%, 0.55)',
  },
  track: {
    flex: 1,
    height: 4,
    borderRadius: 999,
    backgroundColor: 'hsla(0, 0%, 0%, 0.12)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: 'rgb(120,200,140)',
  },
  distPercent: {
    // 100% must fit in one line; otherwise it wraps and breaks alignment.
    width: s(40),
    flexShrink: 0,
    textAlign: 'right',
    color: 'hsla(0, 0%, 0%, 0.55)',
  },
  hintWrap: {
    marginTop: vs(10),
    borderRadius: 8,
    backgroundColor: 'rgb(244,245,247)',
    paddingVertical: vs(8),
    paddingHorizontal: s(10),
  },
  hintText: {
    color: 'hsla(0, 0%, 0%, 0.55)',
  },
});

