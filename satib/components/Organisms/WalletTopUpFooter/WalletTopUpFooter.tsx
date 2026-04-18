import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/metrics';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

type WalletTopUpFooterProps = {
  totalLabel: string;
  totalValue: string;
  topUpButtonLabel: string;
  /** Если не передано или пусто — блок с бонусом не показывается. */
  bonusHint?: string | null;
  onPressTopUp: () => void;
  isLoading?: boolean;
};

function createWalletTopUpFooterStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    footer: {
      backgroundColor: colors.walletTopUpFooterSurface,
      paddingHorizontal: s(16),
      paddingTop: vs(12),
      paddingBottom: TAB_BAR_HEIGHT + vs(16),
      gap: vs(10),
    },
    totalRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    totalLabel: {
      color: colors.walletTopUpTotalLabel,
      fontSize: s(14),
      lineHeight: vs(14),
    },
    totalValue: {
      color: colors.walletTopUpTotalValue,
      fontSize: ms(14),
      lineHeight: vs(14),
    },
    topUpButtonWrap: {
      marginTop: vs(12),
    },
    bonusHintWrap: {
      borderRadius: ms(8),
      height: vs(35),
      paddingHorizontal: s(12),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: s(8),
      backgroundColor: colors.walletTopUpBonusHintBg,
    },
    giftEmoji: {
      fontSize: s(16),
      lineHeight: vs(16),
    },
    bonusHintText: {
      color: colors.walletTopUpBonusHintText,
      fontSize: s(12),
      lineHeight: vs(12),
    },
    footerLoading: {
      opacity: 0.75,
    },
  });
}

export const WalletTopUpFooter = memo(function WalletTopUpFooter({
  totalLabel,
  totalValue,
  topUpButtonLabel,
  bonusHint,
  onPressTopUp,
  isLoading = false,
}: WalletTopUpFooterProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createWalletTopUpFooterStyles(theme.colors), [theme.colors]);

  return (
    <View style={[styles.footer, isLoading && styles.footerLoading]}>
      <View style={styles.totalRow}>
        <Typography style={styles.totalLabel}>{totalLabel}</Typography>
        <Typography weight='semibold' style={styles.totalValue}>
          {totalValue}
        </Typography>
      </View>

      <View style={styles.topUpButtonWrap}>
        <CtaButton
          testID='my-wallet-top-up-button'
          label={isLoading ? 'Загрузка...' : topUpButtonLabel}
          onPress={onPressTopUp}
          loading={isLoading}
          variant='successSolid'
          size='s'
        />
      </View>

      {/* {bonusHint?.trim() ? (
        <View style={styles.bonusHintWrap}>
          <Typography style={styles.giftEmoji}>🎁</Typography>
          <Typography style={styles.bonusHintText}>{bonusHint}</Typography>
        </View>
      ) : null} */}
    </View>
  );
});
