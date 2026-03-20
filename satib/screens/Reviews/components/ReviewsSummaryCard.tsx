import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { ReviewsDistributionItem } from '../Reviews.types';

type ReviewsSummaryCardProps = {
  averageRatingText: string;
  summarySubtitle: string;
  summaryHint: string;
  distribution: ReviewsDistributionItem[];
};

export const ReviewsSummaryCard = memo(function ReviewsSummaryCard({
  averageRatingText,
  summarySubtitle,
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
            75 отзывов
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
    backgroundColor: '#fff',
    paddingHorizontal: s(12),
    paddingTop: vs(10),
    paddingBottom: vs(10),
  },
  title: {
    color: 'rgba(0,0,0,0.7)',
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
    color: '#232325',
    fontSize: 30,
    lineHeight: 34,
  },
  muted: {
    marginTop: vs(2),
    color: 'rgba(0,0,0,0.45)',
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
    color: 'rgba(0,0,0,0.55)',
  },
  track: {
    flex: 1,
    height: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.12)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#78C88C',
  },
  distPercent: {
    width: s(28),
    textAlign: 'right',
    color: 'rgba(0,0,0,0.55)',
  },
  hintWrap: {
    marginTop: vs(10),
    borderRadius: 8,
    backgroundColor: '#F4F5F7',
    paddingVertical: vs(8),
    paddingHorizontal: s(10),
  },
  hintText: {
    color: 'rgba(0,0,0,0.55)',
  },
});

