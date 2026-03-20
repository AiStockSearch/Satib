import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { PaymentItemModel } from '../../Payments.types';

type PaymentHistoryCardProps = {
  item: PaymentItemModel;
};

export const PaymentHistoryCard = memo(function PaymentHistoryCard({ item }: PaymentHistoryCardProps) {
  return (
    <View style={styles.card} testID={`payment-card-${item.id}`}>
      <View style={styles.topRow}>
        <Typography variant='t' weight='regular' style={styles.title}>
          {item.title}
        </Typography>
        <View style={styles.amountWrap}>
          <Typography variant='t' weight='semibold' style={[styles.amount, { color: item.amountColor }]}>
            {item.amountText}
          </Typography>
          <Typography variant='caption' weight='regular' style={styles.balance}>
            {item.balanceText}
          </Typography>
        </View>
      </View>

      {item.detailsTitle ? (
        <Typography variant='body' weight='medium' style={[styles.detailsTitle, { color: item.detailsTitleColor ?? '#5A9AC7' }]} numberOfLines={1}>
          {item.detailsTitle}
        </Typography>
      ) : null}

      {item.validUntilText ? (
        <Typography variant='body' weight='regular' style={styles.validUntil}>
          {item.validUntilText}
        </Typography>
      ) : null}

      <Typography variant='caption' weight='regular' style={styles.metaText}>
        {item.orderNumberText}
      </Typography>
      <Typography variant='caption' weight='regular' style={styles.metaText}>
        {item.dateText}
      </Typography>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    backgroundColor: '#FAFAFB',
    paddingHorizontal: s(14),
    paddingVertical: vs(12),
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: s(8),
  },
  title: {
    flex: 1,
    color: '#2F3032',
  },
  amountWrap: {
    alignItems: 'flex-end',
  },
  amount: {},
  balance: {
    marginTop: vs(2),
    color: 'rgba(0,0,0,0.45)',
  },
  detailsTitle: {
    marginTop: vs(4),
  },
  validUntil: {
    marginTop: vs(2),
    color: 'rgba(0,0,0,0.45)',
  },
  metaText: {
    marginTop: vs(4),
    color: 'rgba(0,0,0,0.35)',
  },
});

