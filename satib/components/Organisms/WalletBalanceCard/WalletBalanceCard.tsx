import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

type WalletBalanceCardProps = {
  balanceLabel: string;
  balanceValue: string;
  bonusPillLabel: string;
};

export const WalletBalanceCard = memo(function WalletBalanceCard({
  balanceLabel,
  balanceValue,
  bonusPillLabel,
}: WalletBalanceCardProps) {
  return (
    <View style={styles.balanceCard}>
      <Typography weight='regular' style={styles.balanceLabel}>
        {balanceLabel}
      </Typography>
      <Typography weight='bold' style={styles.balanceValue}>
        {balanceValue}
      </Typography>

      <View style={styles.bonusPill}>
        <Typography style={styles.giftEmoji}>🎁</Typography>
        <Typography weight='medium' style={styles.bonusPillText}>
          {bonusPillLabel}
        </Typography>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  balanceCard: {
    borderRadius: ms(10),
    minHeight: vs(128),
    gap: vs(4),
    paddingHorizontal: s(20),
    paddingVertical: vs(18),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#69B2D8',
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: s(14),
    lineHeight: vs(14),
  },
  balanceValue: {
    color: '#FFFFFF',
    fontSize: ms(20),
    lineHeight: vs(20),
  },
  bonusPill: {
    borderRadius: ms(999),
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(4),
    marginTop: vs(4),
    paddingHorizontal: s(8),
    paddingVertical: vs(4),
  },
  bonusPillText: {
    color: '#4A4A4A',
    fontSize: s(12),
    lineHeight: vs(12),
  },
  giftEmoji: {
    fontSize: ms(14),
    lineHeight: ms(16),
  },
});

