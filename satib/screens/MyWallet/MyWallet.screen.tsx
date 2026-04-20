import React, { memo, useMemo } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { WalletBalanceCard } from '@/components/Organisms/WalletBalanceCard';
import { WalletTopUpAmountSection } from '@/components/Organisms/WalletTopUpAmountSection';
import { WalletTopUpCurrencySection } from '@/components/Organisms/WalletTopUpCurrencySection';
import { WalletTopUpFooter } from '@/components/Organisms/WalletTopUpFooter';
import { WalletTopUpMethodSection } from '@/components/Organisms/WalletTopUpMethodSection';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

import type { MyWalletViewProps } from './MyWallet.types';

function createMyWalletScreenStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.walletTopUpScreenCanvas,
    },
    loadingContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: colors.modalWrapperOverlayScrim,
      alignItems: 'center',
      justifyContent: 'center',
    },
    body: {
      flex: 1,
      justifyContent: 'space-between',
    },
    scroll: {
      flex: 1,
    },
    content: {
      paddingHorizontal: s(16),
      paddingTop: vs(8),
      paddingBottom: vs(28),
      gap: vs(14),
      flexGrow: 1,
    },
    contentLocked: {
      opacity: 0.72,
      position: 'relative',
    },
  });
}

export const MyWalletView = memo(function MyWalletView({
  headerTitle,
  amountSectionTitle,
  methodSectionTitle,
  currencySectionTitle,
  amountValue,
  amountSuffix,
  balanceLabel,
  balanceValue,
  bonusPillLabel,
  chipAmounts,
  methods,
  selectedMethodId,
  currencyOptions,
  selectedCurrencyId,
  totalLabel,
  totalValue,
  topUpButtonLabel,
  bonusHint,
  isLoading,
  onPressBack,
  onPressAmountChip,
  onChangeAmount,
  onSelectMethod,
  onSelectCurrency,
  onPressTopUp,
}: MyWalletViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createMyWalletScreenStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.screen} testID='my-wallet-screen'>
      <AppHeader
        title={headerTitle}
        canGoBack
        onPressBack={onPressBack}
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text} 
        />

      <View style={styles.body}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps='handled'
          showsVerticalScrollIndicator
        >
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
            <WalletTopUpCurrencySection
              title={currencySectionTitle}
              options={currencyOptions}
              selectedId={selectedCurrencyId}
              onSelectCurrency={onSelectCurrency}
              isLoading={isLoading}
            />
            {isLoading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size='small' color={theme.colors.walletTopUpLoadingSpinner} />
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
