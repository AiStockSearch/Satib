import { memo, useCallback, useMemo, useRef, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { invalidateUserBalanceQueries } from '@/api/users';
import {
  usePaymentsTopUpMutation,
  WALLET_TOP_UP_CURRENCIES_ORDER,
  type PaymentsTopUpCurrencyDto,
  type PaymentsTopUpMethodDto,
} from '@/api/payments';
import { renderPaymentMethodIcon } from '@/assets/icons/payment';
import { ActionModal } from '@/components/Modal/ActionModal';
import { useWallet } from '@/core/react/contexts/WalletContext';
import { PaymentMethodModal } from '@/components/Modal/PaymentMethodModal';
import { PaymentRedirectWebViewModal } from '@/components/Modal/PaymentRedirectWebViewModal/PaymentRedirectWebViewModal';
import { StatusModal } from '@/components/Modal/StatusModal';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import type { PaymentMethodItem, PaymentMethodSubmitPayload } from '@/components/Modal';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { generateIdempotencyKey } from '@/utils/idempotencyKey';

import { effectiveTopUpCurrencyForApi } from './walletTopUpEffectiveCurrency';
import { MyWalletView } from './MyWallet.screen';
import type { MyWalletViewProps, WalletTopUpMethod } from './MyWallet.types';

const amountChips = ['3 000', '10 000', '50 000'] as const;

const TOP_UP_CURRENCY_IDS = new Set<string>(WALLET_TOP_UP_CURRENCIES_ORDER);

function isPaymentsTopUpCurrencyId(id: string): id is PaymentsTopUpCurrencyDto {
  return TOP_UP_CURRENCY_IDS.has(id);
}

function mapTopUpMethodId(methodId: string | null): PaymentsTopUpMethodDto | null {
  if (methodId === 'payme') return 'PAYME';
  if (methodId === 'click') return 'CLICK';
  if (methodId === 'wallet') return 'INTERNAL';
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
  const [paymentRedirectUrl, setPaymentRedirectUrl] = useState<string | null>(null);
  /** Синхронная защита от двойного submit до срабатывания setState(isSubmitting). */
  const topUpRequestInFlightRef = useRef(false);
  const topUpMutation = usePaymentsTopUpMutation();
  const {
    walletBalance,
    bonusBalance,
    isBalanceError,
    isBalancePending,
    topUpAmount,
    topUpCurrency,
    selectedMethodId,
    actions: {
      setTopUpAmountFromInput,
      setTopUpAmount,
      setSelectedMethodId,
      setTopUpCurrency,
      applyTopUpPayment,
    },
  } = useWallet();
  const { visible: paymentModalVisible, show: showPaymentModal, hide: hidePaymentModal } = useModalVisible();
  const {
    visible: paymentWebViewVisible,
    show: showPaymentWebView,
    hide: hidePaymentWebView,
  } = useModalVisible();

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

  const paymentMethods = useMemo<WalletTopUpMethod[]>(
    () => [
      { id: 'wallet', title: i18n._(t`Мой кошелёк`) },
      { id: 'click', title: 'ClickUZ' },
      { id: 'payme', title: 'Payme' },
    ],
    [i18n, i18n.locale]
  );

  const modalMethods = useMemo<PaymentMethodItem[]>(
    () => [
      { id: 'paynet', title: 'PAYNET', icon: renderPaymentMethodIcon('paynet'), disabled: true, description: i18n._(t`Скоро будет доступно`) },
      {
        id: 'wallet',
        title: i18n._(t`Мой кошелёк`),
        icon: renderPaymentMethodIcon('wallet'),
      },
      { id: 'click', title: 'ClickUZ', icon: renderPaymentMethodIcon('click') },
      { id: 'payme', title: 'Payme', icon: renderPaymentMethodIcon('payme') },
    ],
    [i18n, i18n.locale]
  );

  const onSubmitTopUp = useCallback(
    async (payload: PaymentMethodSubmitPayload) => {
      if (isSubmitting || topUpRequestInFlightRef.current) return;
      const method = mapTopUpMethodId(payload.methodId);
      if (!method) {
        setIsErrorModalVisible(true);
        hidePaymentModal();
        return;
      }

      topUpRequestInFlightRef.current = true;
      setIsSubmitting(true);
      applyTopUpPayment(payload);
      hidePaymentModal();

      const idempotencyKey = generateIdempotencyKey();
      try {
        const result = await topUpMutation.mutateAsync({
          amount: payload.payAmount,
          method,
          currency: effectiveTopUpCurrencyForApi(method, topUpCurrency),
          idempotencyKey,
        });
        const redirect = result.redirectUrl?.trim();
        if (redirect) {
          setPaymentRedirectUrl(redirect);
          showPaymentWebView();
          setIsSubmitting(false);
          return;
        }
        void invalidateUserBalanceQueries(queryClient);
        setIsSubmitting(false);
        setIsSuccessModalVisible(true);
      } catch {
        setIsSubmitting(false);
        setIsErrorModalVisible(true);
      } finally {
        topUpRequestInFlightRef.current = false;
      }
    },
    [
      applyTopUpPayment,
      hidePaymentModal,
      isSubmitting,
      queryClient,
      showPaymentWebView,
      topUpCurrency,
      topUpMutation,
    ]
  );

  const amountText = useMemo(() => formatAmount(topUpAmount), [topUpAmount]);

  const amountSuffix = useMemo(() => {
    switch (topUpCurrency) {
      case 'UZS':
      case 'som':
        return i18n._(t`сум`);
      case 'USD':
        return 'USD';
      case 'KZT':
      case 'tenge':
        return i18n._(t`₸`);
      case 'TJS':
      case 'somoni':
        return i18n._(t`сомони`);
      default:
        return topUpCurrency;
    }
  }, [i18n, topUpCurrency]);

  const totalValue = useMemo(
    () => `${new Intl.NumberFormat('ru-RU').format(topUpAmount)} ${amountSuffix}`,
    [amountSuffix, topUpAmount]
  );

  const currencyOptions = useMemo(() => {
    const order: readonly PaymentsTopUpCurrencyDto[] =
      selectedMethodId === 'payme' ? ['UZS'] : WALLET_TOP_UP_CURRENCIES_ORDER;
    return order.map((id) => ({
      id,
      label: ((): string => {
        switch (id) {
          case 'UZS':
            return i18n._(t`Узбекский сум (UZS)`);
          case 'USD':
            return i18n._(t`Доллар США (USD)`);
          case 'KZT':
            return i18n._(t`Казахстанский тенге (KZT)`);
          case 'TJS':
            return i18n._(t`Таджикский сомони (TJS)`);
          default:
            return id;
        }
      })(),
    }));
  }, [i18n, i18n.locale, selectedMethodId]);

  const onSelectCurrency = useCallback(
    (currencyId: string) => {
      if (isSubmitting) return;
      if (!isPaymentsTopUpCurrencyId(currencyId)) return;
      if (selectedMethodId === 'payme' && currencyId !== 'UZS') return;
      setTopUpCurrency(currencyId);
    },
    [isSubmitting, selectedMethodId, setTopUpCurrency]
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
      currencySectionTitle: i18n._(t`Выберите валюту пополнения`),
      amountValue: amountText,
      amountSuffix,
      balanceLabel: i18n._(t`Баланс`),
      balanceValue: balanceLine,
      bonusPillLabel: bonusLine,
      chipAmounts: [...amountChips],
      methods: paymentMethods,
      selectedMethodId,
      currencyOptions,
      selectedCurrencyId: topUpCurrency,
      totalLabel: i18n._(t`Общая сумма`),
      totalValue,
      topUpButtonLabel: i18n._(t`Пополнить кошелёк`),
      isLoading: isSubmitting,
      onPressBack,
      onPressAmountChip,
      onChangeAmount,
      onSelectMethod: (methodId) => {
        if (isSubmitting) return;
        if (methodId === 'paynet') return;
        setSelectedMethodId(methodId);
        if (methodId === 'payme') setTopUpCurrency('UZS');
      },
      onSelectCurrency,
      onPressTopUp,
    }),
    [
      amountSuffix,
      amountText,
      bonusBalance,
      currencyOptions,
      isSubmitting,
      i18n,
      onChangeAmount,
      onPressAmountChip,
      onPressBack,
      onPressTopUp,
      onSelectCurrency,
      paymentMethods,
      selectedMethodId,
      setSelectedMethodId,
      setTopUpCurrency,
      topUpCurrency,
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
      <PaymentRedirectWebViewModal
        visible={paymentWebViewVisible}
        redirectUrl={paymentRedirectUrl}
        autoCloseUrlSubstrings={['payment/success', 'status=success', 'result=success', 'result=ok']}
        onAutoClose={() => {
          hidePaymentWebView();
          setPaymentRedirectUrl(null);
          setIsSuccessModalVisible(true);
          void invalidateUserBalanceQueries(queryClient);
        }}
        onClose={() => {
          hidePaymentWebView();
          setPaymentRedirectUrl(null);
          setIsSuccessModalVisible(true);
          void invalidateUserBalanceQueries(queryClient);
        }}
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
