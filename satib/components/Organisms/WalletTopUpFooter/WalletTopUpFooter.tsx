import React, { memo } from 'react';
import { ActivityIndicator, StyleSheet, TouchableOpacity, View } from 'react-native';

import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

type WalletTopUpFooterProps = {
  totalLabel: string;
  totalValue: string;
  topUpButtonLabel: string;
  bonusHint: string;
  onPressTopUp: () => void;
  isLoading?: boolean;
};

export const WalletTopUpFooter = memo(function WalletTopUpFooter({
  totalLabel,
  totalValue,
  topUpButtonLabel,
  bonusHint,
  onPressTopUp,
  isLoading = false,
}: WalletTopUpFooterProps) {
  return (
    <View style={[styles.footer, isLoading && styles.footerLoading]}>
      <View style={styles.totalRow}>
        <Typography style={styles.totalLabel}>{totalLabel}</Typography>
        <Typography weight='semibold' style={styles.totalValue}>
          {totalValue}
        </Typography>
      </View>

      <TouchableOpacity
        style={[styles.topUpButton, isLoading && styles.topUpButtonDisabled]}
        onPress={onPressTopUp}
        disabled={isLoading}
        testID='my-wallet-top-up-button'
      >
        {isLoading ? (
          <View style={styles.loadingRow}>
            <ActivityIndicator size='small' color='#FFFFFF' />
            <Typography weight='semibold' style={styles.topUpButtonLabel}>
              Загрузка...
            </Typography>
          </View>
        ) : (
          <Typography weight='semibold' style={styles.topUpButtonLabel}>
            {topUpButtonLabel}
          </Typography>
        )}
      </TouchableOpacity>

      <View style={styles.bonusHintWrap}>
        <Typography style={styles.giftEmoji}>🎁</Typography>
        <Typography style={styles.bonusHintText}>{bonusHint}</Typography>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#fff',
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
    color: '#3A3A3A',
    fontSize: s(14),
    lineHeight: vs(14),
  },
  totalValue: {
    color: '#1F1F1F',
    fontSize: ms(14),
    lineHeight: vs(14),
  },
  topUpButton: {
    marginTop: vs(12),
    borderRadius: ms(8),
    height: vs(36),
    backgroundColor: '#72C58A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topUpButtonLabel: {
    color: '#FFFFFF',
    fontSize: s(14),
    lineHeight: vs(14),
  },
  bonusHintWrap: {
    borderRadius: ms(8),
    height: vs(35),
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(8),
    backgroundColor: '#F7F7F7',
  },
  giftEmoji: {
    fontSize: s(16),
    lineHeight: vs(16),
  },
  bonusHintText: {
    color: '#2C2C2C',
    fontSize: s(12),
    lineHeight: vs(12),
  },
  footerLoading: {
    opacity: 0.75,
  },
  topUpButtonDisabled: {
    opacity: 0.6,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
});

