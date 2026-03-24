import React, { memo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { WalletAmountChip } from '@/components/Molecules/WalletAmountChip';
import { WalletStepBadge } from '@/components/Molecules/WalletStepBadge';
import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

type WalletTopUpAmountSectionProps = {
  title: string;
  amountValue: string;
  amountSuffix: string;
  chipAmounts: string[];
  onChangeAmount: (value: string) => void;
  onPressAmountChip: (chipAmount: string) => void;
  isLoading?: boolean;
};

export const WalletTopUpAmountSection = memo(function WalletTopUpAmountSection({
  title,
  amountValue,
  amountSuffix,
  chipAmounts,
  onChangeAmount,
  onPressAmountChip,
  isLoading = false,
}: WalletTopUpAmountSectionProps) {
  return (
    <View style={styles.card}>
      <View style={styles.sectionHeader}>
        <WalletStepBadge step={1} />
        <Typography weight='semibold' style={styles.sectionTitle}>
          {title}
        </Typography>
      </View>

      <View style={styles.amountInputWrap}>
        <TextInput
          value={amountValue}
          onChangeText={onChangeAmount}
          keyboardType='number-pad'
          placeholder='0'
          placeholderTextColor='rgba(0,0,0,0.3)'
          style={styles.amountInput}
          testID='my-wallet-amount-input'
          editable={!isLoading}
        />
        <Typography style={styles.amountSuffix}>{amountSuffix}</Typography>
      </View>

      <View style={styles.chipsRow}>
        {chipAmounts.map((chipAmount) => (
          <WalletAmountChip key={chipAmount} amount={chipAmount} onPress={onPressAmountChip} disabled={isLoading} />
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: ms(10),
    backgroundColor: '#fff',
    padding: s(14),
    gap: vs(12),
    marginTop: vs(12),
    marginBottom: vs(12),
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10),
  },
  sectionTitle: {
    color: '#2A2A2A',
    fontSize: s(16),
    lineHeight: vs(16),
  },
  amountInputWrap: {
    borderRadius: ms(10),
    backgroundColor: '#F4F4F4',
    minHeight: vs(38),
    paddingHorizontal: s(14),
    flexDirection: 'row',
    alignItems: 'center',
  },
  amountInput: {
    flex: 1,
    color: '#1F1F1F',
    fontSize: ms(14),
    lineHeight: ms(18),
    fontFamily: 'InterDisplay-Medium',
  },
  amountSuffix: {
    color: 'rgba(0,0,0,0.45)',
    fontSize: s(12),
    lineHeight: vs(12),
  },
  chipsRow: {
    flexDirection: 'row',
    gap: s(8),
  },
});

