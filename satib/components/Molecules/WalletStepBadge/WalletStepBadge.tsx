import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';

type WalletStepBadgeProps = {
  step: number;
};

function createWalletStepBadgeStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    stepBadge: {
      width: s(26),
      height: s(26),
      borderRadius: s(24),
      backgroundColor: colors.walletStepBadgeBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stepBadgeText: {
      color: colors.walletStepBadgeText,
    },
  });
}

export const WalletStepBadge = memo(function WalletStepBadge({ step }: WalletStepBadgeProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createWalletStepBadgeStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.stepBadge}>
      <Typography weight='bold' style={styles.stepBadgeText}>
        {step}
      </Typography>
    </View>
  );
});
