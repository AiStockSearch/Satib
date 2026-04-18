import { memo, useMemo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { WalletAmountChip } from '@/components/Molecules/WalletAmountChip';
import { WalletStepBadge } from '@/components/Molecules/WalletStepBadge';
import { Typography } from '@/components/Typography';
import { FONT_FAMILY } from '@/constants/fontFamily';
import type { AppRestyleTheme } from '@/theme';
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

function createWalletTopUpAmountSectionStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      borderRadius: ms(10),
      backgroundColor: colors.walletTopUpSectionCardBg,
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
      color: colors.walletTopUpSectionTitle,
      fontSize: s(16),
      lineHeight: vs(16),
    },
    amountInputWrap: {
      borderRadius: ms(10),
      backgroundColor: colors.walletTopUpAmountFieldBg,
      borderWidth: 1,
      borderColor: colors.walletTopUpAmountFieldBorder,
      minHeight: vs(38),
      paddingHorizontal: s(14),
      flexDirection: 'row',
      alignItems: 'center',
    },
    amountInput: {
      flex: 1,
      color: colors.walletTopUpAmountInput,
      fontSize: ms(14),
      lineHeight: ms(18),
      fontFamily: FONT_FAMILY.interDisplayMedium,
    },
    amountSuffix: {
      color: colors.walletTopUpAmountSuffix,
      fontSize: s(12),
      lineHeight: vs(12),
    },
    chipsRow: {
      flexDirection: 'row',
      gap: s(8),
    },
  });
}

export const WalletTopUpAmountSection = memo(function WalletTopUpAmountSection({
  title,
  amountValue,
  amountSuffix,
  chipAmounts,
  onChangeAmount,
  onPressAmountChip,
  isLoading = false,
}: WalletTopUpAmountSectionProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createWalletTopUpAmountSectionStyles(theme.colors), [theme.colors]);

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
          placeholderTextColor={theme.colors.modalTextFieldPlaceholder}
          style={styles.amountInput}
          testID='my-wallet-amount-input'
          editable={!isLoading}
        />
        <Typography style={styles.amountSuffix}>{amountSuffix}</Typography>
      </View>

      <View style={styles.chipsRow}>
        {chipAmounts.map((chipAmount) => (
          <WalletAmountChip key={chipAmount} amountValue={amountValue} amount={chipAmount} onPress={onPressAmountChip} disabled={isLoading} />
        ))}
      </View>
    </View>
  );
});
