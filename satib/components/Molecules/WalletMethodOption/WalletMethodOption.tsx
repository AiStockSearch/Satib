import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { renderPaymentMethodIcon } from '@/assets/icons/payment';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

type WalletMethodId = 'paynet' | 'click' | 'payme';

type WalletMethodOptionProps = {
  id: WalletMethodId;
  title: string;
  isSelected: boolean;
  onSelect: (id: WalletMethodId) => void;
  disabled?: boolean;
};

function createWalletMethodOptionStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    methodRow: {
      borderRadius: ms(8),
      borderWidth: 1,
      borderColor: colors.walletMethodRowBorder,
      backgroundColor: colors.walletMethodRowBg,
      minHeight: vs(36),
      paddingHorizontal: s(12),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    methodRowSelected: {
      borderColor: colors.walletMethodRowBorderSelected,
      backgroundColor: colors.walletMethodRowBgSelected,
    },
    methodLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(10),
    },
    methodTitle: {
      color: colors.walletMethodTitle,
    },
    radioOuter: {
      width: s(18),
      height: s(18),
      borderRadius: s(9),
      borderWidth: 1,
      borderColor: colors.walletRadioOuterBorder,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.walletRadioSurface,
    },
    radioOuterSelected: {
      borderColor: colors.walletRadioBorderSelected,
    },
    radioInner: {
      width: s(10),
      height: s(10),
      borderRadius: s(5),
      backgroundColor: colors.walletRadioInnerSelected,
    },
    methodRowDisabled: {
      opacity: 0.5,
    },
  });
}

export const WalletMethodOption = memo(function WalletMethodOption({
  id,
  title,
  isSelected,
  onSelect,
  disabled = false,
}: WalletMethodOptionProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createWalletMethodOptionStyles(theme.colors), [theme.colors]);

  return (
    <Pressable
      style={[styles.methodRow, isSelected && styles.methodRowSelected, disabled && styles.methodRowDisabled]}
      onPress={() => onSelect(id)}
      disabled={disabled}
      testID={`my-wallet-method-${id}`}
    >
      <View style={styles.methodLeft}>
        {renderPaymentMethodIcon(id)}
        <Typography style={styles.methodTitle}>{title}</Typography>
      </View>

      <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}>
        {isSelected ? <View style={styles.radioInner} /> : null}
      </View>
    </Pressable>
  );
});
