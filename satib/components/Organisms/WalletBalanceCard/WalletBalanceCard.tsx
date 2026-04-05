import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

type WalletBalanceCardProps = {
  balanceLabel: string;
  balanceValue: string;
  bonusPillLabel: string;
};

function createWalletBalanceCardStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    balanceCard: {
      borderRadius: ms(10),
      minHeight: vs(128),
      gap: vs(4),
      paddingHorizontal: s(20),
      paddingVertical: vs(18),
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.walletBalanceCardBg,
    },
    balanceLabel: {
      color: colors.walletBalanceLabelOnCard,
      fontSize: s(14),
      lineHeight: vs(14),
    },
    balanceValue: {
      color: colors.walletBalanceValueOnCard,
      fontSize: ms(20),
      lineHeight: vs(20),
    },
    bonusPill: {
      borderRadius: ms(999),
      backgroundColor: colors.walletBonusPillBg,
      flexDirection: 'row',
      alignItems: 'center',
      // gap: s(4),
      marginTop: vs(4),
      paddingHorizontal: s(8),
      paddingVertical: vs(4),
    },
    bonusPillText: {
      color: colors.walletBonusPillText,
      fontSize: s(12),
      lineHeight: vs(12),
    },
    giftEmoji: {
      fontSize: ms(14),
      lineHeight: ms(16),
    },

    bonusPillContainer: {
      justifyContent:'center',
      alignItems:'center',
      backgroundColor: colors.walletBonusPillBg,
      paddingHorizontal:s(8),
      paddingVertical:vs(4),
      borderRadius:ms(999),
    },
  });
}

export const WalletBalanceCard = memo(function WalletBalanceCard({
  balanceLabel,
  balanceValue,
  bonusPillLabel,
}: WalletBalanceCardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createWalletBalanceCardStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.balanceCard}>
      <Typography weight='black' style={styles.balanceLabel}>
        {balanceLabel}
      </Typography>
      <Typography weight='medium' style={styles.balanceValue}>
        {balanceValue}
      </Typography>

<View style={{justifyContent:'center', alignItems:'center'}}>
      <View style={styles.bonusPillContainer}>
        <Typography weight='regular' style={styles.bonusPillText}>
          {bonusPillLabel}
        </Typography>
</View>
      </View>
    </View>
  );
});
