import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { renderPaymentMethodIcon } from '@/assets/icons/payment';
import { ActionModal } from '@/components/Modal/ActionModal';
import { useWallet } from '@/core/react/contexts/WalletContext';
import { PaymentMethodModal } from '@/components/Modal/PaymentMethodModal';
import { StatusModal } from '@/components/Modal/StatusModal';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import type { PaymentMethodItem, PaymentMethodSubmitPayload } from '@/components/Modal';

import { MyWalletView } from './MyWallet.screen';
import type { MyWalletViewProps, WalletTopUpMethod } from './MyWallet.types';

const amountChips = ['3 000', '10 000', '50 000'] as const;

const paymentMethods: WalletTopUpMethod[] = [
  { id: 'paynet', title: 'PAYNET' },
  { id: 'click', title: 'ClickUZ' },
  { id: 'payme', title: 'Payme' },
];

function formatAmount(value: number): string {
  const safe = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
  return new Intl.NumberFormat('ru-RU').format(safe);
}

export const MyWalletScreen = memo(function MyWalletScreen() {
  const { i18n } = useLingui();
  const navigation = useNavigation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
  const [isErrorModalVisible, setIsErrorModalVisible] = useState(false);
  const waitingBrowserReturnRef = useRef(false);
  const appStateRef = useRef(AppState.currentState);
  const returnTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const {
    walletBalance,
    bonusBalance,
    topUpAmount,
    selectedMethodId,
    estimatedTopUpBonus,
    actions: { setTopUpAmountFromInput, setTopUpAmount, setSelectedMethodId, applyTopUpPayment },
  } = useWallet();
  const { visible: paymentModalVisible, show: showPaymentModal, hide: hidePaymentModal } = useModalVisible();

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      const wasBackground = appStateRef.current.match(/inactive|background/);
      appStateRef.current = nextState;

      if (!waitingBrowserReturnRef.current) return;
      if (!wasBackground || nextState !== 'active') return;

      if (returnTimeoutRef.current) {
        clearTimeout(returnTimeoutRef.current);
        returnTimeoutRef.current = null;
      }
      waitingBrowserReturnRef.current = false;
      setIsSubmitting(false);
      setIsSuccessModalVisible(true);
    });

    return () => {
      if (returnTimeoutRef.current) {
        clearTimeout(returnTimeoutRef.current);
        returnTimeoutRef.current = null;
      }
      subscription.remove();
    };
  }, []);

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
      { id: 'paynet', title: 'PAYNET', icon: renderPaymentMethodIcon('paynet') },
      { id: 'click', title: 'ClickUZ', icon: renderPaymentMethodIcon('click') },
      { id: 'payme', title: 'Payme', icon: renderPaymentMethodIcon('payme') },
    ],
    []
  );

  const onSubmitTopUp = useCallback(
    async (payload: PaymentMethodSubmitPayload) => {
      if (isSubmitting) return;
      setIsSubmitting(true);
      applyTopUpPayment(payload);
      hidePaymentModal();
      waitingBrowserReturnRef.current = true;
      if (returnTimeoutRef.current) {
        clearTimeout(returnTimeoutRef.current);
      }
      returnTimeoutRef.current = setTimeout(() => {
        if (!waitingBrowserReturnRef.current) return;
        waitingBrowserReturnRef.current = false;
        setIsSubmitting(false);
        setIsErrorModalVisible(true);
      }, 90_000);

      const paymentUrl = `https://payments.google.com/?method=${payload.methodId ?? 'unknown'}&amount=${payload.payAmount}`;
      const chromeUrl = `googlechrome://payments.google.com/?method=${payload.methodId ?? 'unknown'}&amount=${payload.payAmount}`;
      try {
        const chromeSupported = await Linking.canOpenURL(chromeUrl);
        if (chromeSupported) {
          await Linking.openURL(chromeUrl);
          return;
        }

        const supported = await Linking.canOpenURL(paymentUrl);
        if (supported) {
          await Linking.openURL(paymentUrl);
          return;
        }
      } catch {
        // Browser open failure handled below via error modal.
      }

      if (returnTimeoutRef.current) {
        clearTimeout(returnTimeoutRef.current);
        returnTimeoutRef.current = null;
      }
      waitingBrowserReturnRef.current = false;
      setIsSubmitting(false);
      setIsErrorModalVisible(true);
    },
    [applyTopUpPayment, hidePaymentModal, isSubmitting]
  );

  const amountText = useMemo(() => formatAmount(topUpAmount), [topUpAmount]);
  const totalValue = useMemo(
    () => `${new Intl.NumberFormat('ru-RU').format(topUpAmount)} ${i18n._(t`сум`)}`,
    [i18n, topUpAmount]
  );

  const viewProps = useMemo<MyWalletViewProps>(
    () => ({
      headerTitle: i18n._(t`Мой кошелёк`),
      amountSectionTitle: i18n._(t`Введите сумму пополнения`),
      methodSectionTitle: i18n._(t`Выберите способ пополнения`),
      amountValue: amountText,
      amountSuffix: i18n._(t`сум`),
      balanceLabel: i18n._(t`Баланс`),
      balanceValue: `${new Intl.NumberFormat('ru-RU').format(walletBalance)} ${i18n._(t`сум`)}`,
      bonusPillLabel: i18n._(t`${new Intl.NumberFormat('ru-RU').format(bonusBalance)} бонусов`),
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
      walletBalance,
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
