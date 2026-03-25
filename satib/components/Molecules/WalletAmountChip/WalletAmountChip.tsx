import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

type WalletAmountChipProps = {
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
    },
    amountChipText: {
      color: colors.walletAmountChipText,
      fontSize: s(13),
      lineHeight: vs(13),
    },
    amountChipDisabled: {
      opacity: 0.5,
    },
  });
}

export const WalletAmountChip = memo(function WalletAmountChip({
  amount,
  onPress,
  disabled = false,
}: WalletAmountChipProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createWalletAmountChipStyles(theme.colors), [theme.colors]);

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
