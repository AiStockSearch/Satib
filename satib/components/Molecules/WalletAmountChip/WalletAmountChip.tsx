import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

type WalletAmountChipProps = {
  amountValue: string;
  amount: string;
  onPress: (amount: string) => void;
  disabled?: boolean;
};

function createWalletAmountChipStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    amountChip: {
      borderRadius: ms(999),
      borderWidth: 1,
      borderColor: colors.walletAmountChipBorder,
      backgroundColor: colors.walletAmountChipBg,
      paddingHorizontal: s(10),
      paddingVertical: vs(4),
      paddingBottom: vs(3),
    },
    amountChipText: {
      color: colors.walletAmountChipText,
      fontSize: s(14),
      lineHeight: vs(14),
    },
    amountChipDisabled: {
      opacity: 0.5,
    },
  });
}

export const WalletAmountChip = memo(function WalletAmountChip({
  amountValue,
  amount,
  onPress,
  disabled = false,
}: WalletAmountChipProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createWalletAmountChipStyles(theme.colors), [theme.colors]);

  const amountValueNumber = amountValue.replaceAll('\u00A0', '')
  const amountNumber = amount.replaceAll(' ', '')
  return (
    <Pressable
      style={[
        styles.amountChip,
        disabled && styles.amountChipDisabled,
        amountValueNumber === amountNumber && { borderWidth: 2, borderColor: theme.colors.ctaSuccessBg },
      ]}
      onPress={() => onPress(amount)}
      disabled={disabled}
      testID={`my-wallet-chip-${amount}`}
    >
      <Typography weight={
        amountValueNumber === amountNumber ? 'semibold' : 'regular'}
        style={[styles.amountChipText,
        amountValueNumber === amountNumber && {
          color: theme.colors.ctaSuccessBg
        },
        ]}>
        +{amount}
      </Typography>
    </Pressable>
  );
});
