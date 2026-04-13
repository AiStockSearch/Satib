import React, { memo, useCallback, useMemo, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { invalidateUserBalanceQueries } from '@/api/users';
import { usePaymentsTopUpMutation, type PaymentsTopUpMethodDto } from '@/api/payments';
import { renderPaymentMethodIcon } from '@/assets/icons/payment';
import { ActionModal } from '@/components/Modal/ActionModal';
import { useWallet } from '@/core/react/contexts/WalletContext';
import { PaymentMethodModal } from '@/components/Modal/PaymentMethodModal';
import { StatusModal } from '@/components/Modal/StatusModal';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import type { PaymentMethodItem, PaymentMethodSubmitPayload } from '@/components/Modal';
import { useExternalBrowserFlow } from '@/hooks/useExternalBrowserFlow';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { generateIdempotencyKey } from '@/utils/idempotencyKey';

import { MyWalletView } from './MyWallet.screen';
import type { MyWalletViewProps, WalletTopUpMethod } from './MyWallet.types';

const amountChips = ['3 000', '10 000', '50 000'] as const;

const paymentMethods: WalletTopUpMethod[] = [
  { id: 'click', title: 'ClickUZ' },
  { id: 'payme', title: 'Payme' },
];

function mapTopUpMethodId(methodId: string | null): PaymentsTopUpMethodDto | null {
  if (methodId === 'payme') return 'PAYME';
  if (methodId === 'click') return 'CLICK';
  // 'paynet' is currently not supported as a top-up method in Payments API.
  return null;
}

function formatAmount(value: number): string {
  const safe = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
  return new Intl.NumberFormat('ru-RU').format(safe);
}

export const MyWalletScreen = memo(function MyWalletScreen() {
  const { i18n } = useLingui();
  const navigation = useNavigation();
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  const queryClient = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
  const [isErrorModalVisible, setIsErrorModalVisible] = useState(false);
  const topUpMutation = usePaymentsTopUpMutation();
  const {
    walletBalance,
    bonusBalance,
    isBalanceError,
    isBalancePending,
    topUpAmount,
    selectedMethodId,
    estimatedTopUpBonus,
    actions: { setTopUpAmountFromInput, setTopUpAmount, setSelectedMethodId, applyTopUpPayment },
  } = useWallet();
  const { visible: paymentModalVisible, show: showPaymentModal, hide: hidePaymentModal } = useModalVisible();
  const handleBrowserReturn = useCallback(() => {
    setIsSubmitting(false);
    setIsSuccessModalVisible(true);
    void invalidateUserBalanceQueries(queryClient);
  }, [queryClient]);
  const handleBrowserFailure = useCallback(() => {
    setIsSubmitting(false);
    setIsErrorModalVisible(true);
  }, []);
  const { startWaiting, failFlow, openExternalUrls } = useExternalBrowserFlow({
    onReturn: handleBrowserReturn,
    onFailure: handleBrowserFailure,
  });

  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs]),
  );

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Profile' as never);
  }, [navigation]);

  const onChangeAmount = useCallback((value: string) => {
    if (isSubmitting) return;
    setTopUpAmountFromInput(value);
  }, [isSubmitting, setTopUpAmountFromInput]);

  const onPressAmountChip = useCallback((chipAmount: string) => {
    if (isSubmitting) return;
    setTopUpAmount(Number.parseInt(chipAmount.replace(/\s/g, ''), 10));
  }, [isSubmitting, setTopUpAmount]);

  const onPressTopUp = useCallback(() => {
    if (isSubmitting) return;
    showPaymentModal();
  }, [isSubmitting, showPaymentModal]);

  const modalMethods = useMemo<PaymentMethodItem[]>(
    () => [
      { id: 'paynet', title: 'PAYNET', icon: renderPaymentMethodIcon('paynet'), disabled: true, description: i18n._(t`Скоро будет доступно`) },
      { id: 'click', title: 'ClickUZ', icon: renderPaymentMethodIcon('click') },
      { id: 'payme', title: 'Payme', icon: renderPaymentMethodIcon('payme') },
    ],
    [i18n, i18n.locale]
  );

  const onSubmitTopUp = useCallback(
    async (payload: PaymentMethodSubmitPayload) => {
      if (isSubmitting) return;
      const method = mapTopUpMethodId(payload.methodId);
      if (!method) {
        setIsErrorModalVisible(true);
        hidePaymentModal();
        return;
      }

      setIsSubmitting(true);
      applyTopUpPayment(payload);
      hidePaymentModal();

      try {
        const result = await topUpMutation.mutateAsync({
          amount: payload.payAmount,
          method,
          idempotencyKey: generateIdempotencyKey(),
        });
        startWaiting();
        const opened = await openExternalUrls([result.redirectUrl]);
        if (opened) return;
        failFlow();
      } catch {
        setIsSubmitting(false);
        setIsErrorModalVisible(true);
      }
    },
    [
      applyTopUpPayment,
      failFlow,
      hidePaymentModal,
      isSubmitting,
      openExternalUrls,
      startWaiting,
      topUpMutation,
    ]
  );

  const amountText = useMemo(() => formatAmount(topUpAmount), [topUpAmount]);
  const totalValue = useMemo(
    () => `${new Intl.NumberFormat('ru-RU').format(topUpAmount)} ${i18n._(t`сум`)}`,
    [i18n, topUpAmount]
  );

  const balanceLine = useMemo(() => {
    if (isBalanceError) return '—';
    if (isBalancePending) return '…';
    return `${new Intl.NumberFormat('ru-RU').format(walletBalance)} ${i18n._(t`сум`)}`;
  }, [i18n, isBalanceError, isBalancePending, walletBalance]);

  const bonusLine = useMemo(() => {
    if (isBalanceError) return '—';
    if (isBalancePending) return '…';
    return `${new Intl.NumberFormat('ru-RU').format(bonusBalance)} ${i18n._(t`бонусов`)}`;
  }, [bonusBalance, i18n, isBalanceError, isBalancePending]);

  const viewProps = useMemo<MyWalletViewProps>(
    () => ({
      headerTitle: i18n._(t`Мой кошелёк`),
      amountSectionTitle: i18n._(t`Введите сумму пополнения`),
      methodSectionTitle: i18n._(t`Выберите способ пополнения`),
      amountValue: amountText,
      amountSuffix: i18n._(t`сум`),
      balanceLabel: i18n._(t`Баланс`),
      balanceValue: balanceLine,
      bonusPillLabel: bonusLine,
      chipAmounts: [...amountChips],
      methods: paymentMethods,
      selectedMethodId,
      totalLabel: i18n._(t`Общая сумма`),
      totalValue,
      topUpButtonLabel: i18n._(t`Пополнить кошелёк`),
      bonusHint: i18n._(t`${new Intl.NumberFormat('ru-RU').format(estimatedTopUpBonus)} бонусов за это пополнение!`),
      isLoading: isSubmitting,
      onPressBack,
      onPressAmountChip,
      onChangeAmount,
      onSelectMethod: (methodId) => {
        if (isSubmitting) return;
        if (methodId === 'paynet') return;
        setSelectedMethodId(methodId);
      },
      onPressTopUp,
    }),
    [
      amountText,
      bonusBalance,
      estimatedTopUpBonus,
      isSubmitting,
      i18n,
      onChangeAmount,
      onPressAmountChip,
      onPressBack,
      onPressTopUp,
      selectedMethodId,
      setSelectedMethodId,
      totalValue,
      balanceLine,
      bonusLine,
    ]
  );

  return (
    <>
      <MyWalletView {...viewProps} />
      <PaymentMethodModal
        visible={paymentModalVisible}
        onClose={() => {
          if (isSubmitting) return;
          hidePaymentModal();
        }}
        payAmount={topUpAmount}
        methods={modalMethods}
        initialMethodId={selectedMethodId}
        onSubmit={onSubmitTopUp}
      />
      <StatusModal
        visible={isSuccessModalVisible}
        title={i18n._(t`Пополнение успешно`)}
        description={i18n._(t`Проверьте баланс`)}
        buttonLabel={i18n._(t`Понятно`)}
        onClose={() => setIsSuccessModalVisible(false)}
        iconType='success'
        testIDPrefix='wallet-top-up-success-modal'
      />
      <ActionModal
        visible={isErrorModalVisible}
        title={i18n._(t`Не удалось открыть оплату`)}
        description={i18n._(t`Проверьте подключение к интернету и повторите попытку`)}
        primaryLabel={i18n._(t`Повторить`)}
        secondaryLabel={i18n._(t`Отмена`)}
        onPrimaryPress={() => {
          setIsErrorModalVisible(false);
          showPaymentModal();
        }}
        onSecondaryPress={() => setIsErrorModalVisible(false)}
        testIDPrefix='wallet-top-up-error-modal'
      />
    </>
  );
});
