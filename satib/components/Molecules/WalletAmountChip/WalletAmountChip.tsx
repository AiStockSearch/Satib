import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

type WalletAmountChipProps = {
  amount: string;
  onPress: (amount: string) => void;
  disabled?: boolean;
};

export const WalletAmountChip = memo(function WalletAmountChip({
  amount,
  onPress,
  disabled = false,
}: WalletAmountChipProps) {
  return (
    <Pressable
      style={[styles.amountChip, disabled && styles.amountChipDisabled]}
      onPress={() => onPress(amount)}
      disabled={disabled}
      testID={`my-wallet-chip-${amount}`}
    >
      <Typography weight='light' style={styles.amountChipText}>
        +{amount}
      </Typography>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  amountChip: {
    borderRadius: ms(999),
    borderWidth: 1,
    borderColor: '#E3E6EA',
    // backgroundColor: '#6EC6841A',
    backgroundColor: '#E3E6EA',
    paddingHorizontal: s(10),
    paddingVertical: vs(4),
  },
  amountChipText: {
    color: '#3C3C3C',
    fontSize: s(13),
    lineHeight: vs(13),
  },
  amountChipDisabled: {
    opacity: 0.5,
  },
});

