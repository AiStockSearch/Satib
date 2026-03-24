import React, { memo } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';

import { WalletBalanceCard } from '@/components/Organisms/WalletBalanceCard';
import { WalletTopUpAmountSection } from '@/components/Organisms/WalletTopUpAmountSection';
import { WalletTopUpFooter } from '@/components/Organisms/WalletTopUpFooter';
import { WalletTopUpMethodSection } from '@/components/Organisms/WalletTopUpMethodSection';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs } from '@/utils/scale';

import type { MyWalletViewProps } from './MyWallet.types';

export const MyWalletView = memo(function MyWalletView({
  headerTitle,
  amountSectionTitle,
  methodSectionTitle,
  amountValue,
  amountSuffix,
  balanceLabel,
  balanceValue,
  bonusPillLabel,
  chipAmounts,
  methods,
  selectedMethodId,
  totalLabel,
  totalValue,
  topUpButtonLabel,
  bonusHint,
  isLoading,
  onPressBack,
  onPressAmountChip,
  onChangeAmount,
  onSelectMethod,
  onPressTopUp,
}: MyWalletViewProps) {
  return (
    <View style={styles.screen} testID='my-wallet-screen'>
      <AppHeader title={headerTitle} canGoBack onPressBack={onPressBack} />

      <View style={styles.body}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={isLoading ? styles.contentLocked : undefined}>
            <WalletBalanceCard
              balanceLabel={balanceLabel}
              balanceValue={balanceValue}
              bonusPillLabel={bonusPillLabel}
            />
            <WalletTopUpAmountSection
              title={amountSectionTitle}
              amountValue={amountValue}
              amountSuffix={amountSuffix}
              chipAmounts={chipAmounts}
              onChangeAmount={onChangeAmount}
              onPressAmountChip={onPressAmountChip}
              isLoading={isLoading}
            />
            <WalletTopUpMethodSection
              title={methodSectionTitle}
              methods={methods}
              selectedMethodId={selectedMethodId}
              onSelectMethod={onSelectMethod}
              isLoading={isLoading}
            />
            {isLoading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size='small' color='#72C58A' />
              </View>
            )}
          </View>
        </ScrollView>

        <WalletTopUpFooter
          totalLabel={totalLabel}
          totalValue={totalValue}
          topUpButtonLabel={topUpButtonLabel}
          bonusHint={bonusHint}
          onPressTopUp={onPressTopUp}
          isLoading={isLoading}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  body: {
    flex: 1,
    justifyContent: 'space-between',
  },
  content: {
    paddingHorizontal: s(16),
    paddingTop: vs(8),
    paddingBottom: vs(12),
    gap: vs(14),
  },
  contentLocked: {
    opacity: 0.72,
    position: 'relative',
  },
});
