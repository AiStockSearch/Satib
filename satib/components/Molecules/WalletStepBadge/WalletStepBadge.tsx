import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s } from '@/utils/scale';

type WalletStepBadgeProps = {
  step: number;
};

export const WalletStepBadge = memo(function WalletStepBadge({ step }: WalletStepBadgeProps) {
  return (
    <View style={styles.stepBadge}>
      <Typography weight='bold' style={styles.stepBadgeText}>{step}</Typography>
    </View>
  );
});

const styles = StyleSheet.create({
  stepBadge: {
    width: s(26),
    height: s(26),
    borderRadius: s(24),
    backgroundColor: '#E6EEF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBadgeText: {
    color: '#65727E',
  },
});

