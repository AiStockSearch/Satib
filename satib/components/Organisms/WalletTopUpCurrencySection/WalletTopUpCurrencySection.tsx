import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow';
import { WalletStepBadge } from '@/components/Molecules/WalletStepBadge';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type WalletTopUpCurrencyOption = {
  id: string;
  label: string;
};

type WalletTopUpCurrencySectionProps = {
  title: string;
  options: WalletTopUpCurrencyOption[];
  selectedId: string;
  onSelectCurrency: (id: string) => void;
  isLoading?: boolean;
};

function createWalletTopUpCurrencySectionStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      borderRadius: ms(10),
      backgroundColor: colors.walletTopUpSectionCardBg,
      padding: s(14),
      gap: vs(12),
      marginTop: vs(10),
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
    list: {
      gap: vs(10),
    },
  });
}

export const WalletTopUpCurrencySection = memo(function WalletTopUpCurrencySection({
  title,
  options,
  selectedId,
  onSelectCurrency,
  isLoading = false,
}: WalletTopUpCurrencySectionProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createWalletTopUpCurrencySectionStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.card}>
      <View style={styles.sectionHeader}>
        <WalletStepBadge step={3} />
        <Typography weight='semibold' style={styles.sectionTitle}>
          {title}
        </Typography>
      </View>

      <View style={styles.list}>
        {options.map((opt) => (
          <SettingsFormCheckboxRow
            key={opt.id}
            testID={`my-wallet-currency-${opt.id}`}
            label={opt.label}
            checked={selectedId === opt.id}
            controlType='radio'
            disabled={isLoading}
            onToggle={() => {
              if (isLoading) return;
              onSelectCurrency(opt.id);
            }}
          />
        ))}
      </View>
    </View>
  );
});
