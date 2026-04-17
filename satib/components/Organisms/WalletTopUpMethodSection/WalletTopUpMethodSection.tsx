import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { WalletMethodOption } from '@/components/Molecules/WalletMethodOption';
import { WalletStepBadge } from '@/components/Molecules/WalletStepBadge';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

type WalletMethod = {
  id: 'wallet' | 'paynet' | 'click' | 'payme';
  title: string;
};

type WalletTopUpMethodSectionProps = {
  title: string;
  methods: WalletMethod[];
  selectedMethodId: WalletMethod['id'];
  onSelectMethod: (methodId: WalletMethod['id']) => void;
  isLoading?: boolean;
};

function createWalletTopUpMethodSectionStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      borderRadius: ms(10),
      backgroundColor: colors.walletTopUpSectionCardBg,
      padding: s(14),
      gap: vs(12),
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
    methodsList: {
      gap: vs(8),
    },
  });
}

export const WalletTopUpMethodSection = memo(function WalletTopUpMethodSection({
  title,
  methods,
  selectedMethodId,
  onSelectMethod,
  isLoading = false,
}: WalletTopUpMethodSectionProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createWalletTopUpMethodSectionStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.card}>
      <View style={styles.sectionHeader}>
        <WalletStepBadge step={2} />
        <Typography weight='semibold' style={styles.sectionTitle}>
          {title}
        </Typography>
      </View>

      <View style={styles.methodsList}>
        {methods.map((method) => (
          <WalletMethodOption
            key={method.id}
            id={method.id}
            title={method.title}
            isSelected={selectedMethodId === method.id}
            onSelect={onSelectMethod}
            disabled={isLoading}
          />
        ))}
      </View>
    </View>
  );
});
