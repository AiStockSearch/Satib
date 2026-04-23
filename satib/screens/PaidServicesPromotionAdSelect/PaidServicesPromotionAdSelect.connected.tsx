import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { I18n } from '@lingui/core';
import { useCallback, useMemo, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { useTheme } from '@shopify/restyle';

import { adsApi } from '@/api/ads';
import { parseApiError } from '@/api/http/httpError';
import { invalidateUserBalanceQueries } from '@/api/users';
import { renderPaymentMethodIcon } from '@/assets/icons/payment';
import { PaymentMethodModal } from '@/components/Modal/PaymentMethodModal';
import type { PaymentMethodItem, PaymentMethodSubmitPayload } from '@/components/Modal/PaymentMethodModal/PaymentMethodModal.types';
import { formatSumAmount } from '@/components/Modal/PaymentMethodModal/PaymentMethodModal.utils';
import { useWallet } from '@/core/react/contexts/WalletContext';
import { useExternalBrowserFlow } from '@/hooks/useExternalBrowserFlow';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import type { AppRestyleTheme } from '@/theme';
import type {
  AdvertisementItemModel,
  AdvertisementSortKey,
} from '@/types/advertisementScreen.types';

import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { uiLogInfo } from '@/core/logger';
import { runtimeSafeScreenDefaults, withRuntimeSafeScreen } from '@/core/runtime';
import { APP_ROUTER } from '@/constants/ROUTER';

import { buildAppliedCalculatorModel } from '@/screens/PaidServices/domain/paidServicesAppliedCalculator';
import { buildPromotionTariffsForApi } from '@/screens/PaidServices/domain/buildPromotionTariffsForApi';
import { PAID_SERVICES_MOCK_PACKAGES } from '@/screens/PaidServices/domain/paidServicesMockPackages';
import { usePaidServicesFlow } from '@/screens/PaidServices/flow/PaidServicesFlowContext';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import type { PaidServicesStackParamList } from '@/screens/PaidServices/flow/PaidServicesFlowParamList';

import { useAdvertisementMyAdsPagination } from '@/screens/advertisement-screen/hooks/useAdvertisementMyAdsPagination';
import { buildAdvertisementFallbackCatalogItem } from '@/screens/advertisement-screen/advertisementCardStatusSpec';

import type { PromotionAdSelectItem } from './domain';
import { buildPaidServicesPromotionAdSelectVm, filterSelectedAdIdsForPromotionApi } from './domain';
import { createPromotionAdSelectionHandlers } from './flow';

import { PaidServicesPromotionAdSelectView } from './PaidServicesPromotionAdSelect.screen';
import { buildAppliedCalculatorRowsVm } from '../PaidServicesPromotion/PaidServicesPromotion.config';
import { usePaidServicesPromotionCustomText } from '../PaidServicesPromotion/usePaidServicesPromotionCustomText';
import { useCustomStyle } from './hooks/useCustomStyle';
import { generateIdempotencyKey } from '@/utils/idempotencyKey';

import { mapPromotionUiPaymentMethodToApi } from './flow/mapPromotionUiPaymentMethodToApi';

/** Мок бонуса в чекауте (до появления поля в API). */
const PROMOTION_AD_SELECT_CHECKOUT_BONUS_SOM = 300;

function buildCheckoutServicesTotalLabel(i18n: I18n, count: number): string {
  const n = Math.max(0, Math.floor(count));
  const num = i18n.number(n);
  const mod10 = n % 10;
  const mod100 = n % 100;
  const prefix = i18n._(t`Итого за`);
  if (mod10 === 1 && mod100 !== 11) {
    return `${prefix} ${num} ${i18n._(t`услугу`)}`;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${prefix} ${num} ${i18n._(t`услуги`)}`;
  }
  return `${prefix} ${num} ${i18n._(t`услуг`)}`;
}

function PaidServicesPromotionAdSelectScreenBase() {
  const { i18n } = useLingui();
  const customText = usePaidServicesPromotionCustomText();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<PaidServicesStackParamList>>();
  const queryClient = useQueryClient();
  const { state, dispatch } = usePaidServicesFlow();
  const { walletBalance, bonusBalance, actions } = useWallet();
  const { applyPromotionPayment } = actions;
  const { visible: promotionPaymentModalVisible, show: showPromotionPaymentModal, hide: hidePromotionPaymentModal } =
    useModalVisible();
  const [isPromoteSubmitting, setIsPromoteSubmitting] = useState(false);
  const promoteRequestInFlightRef = useRef(false);
  const pendingPromoteRef = useRef<{
    selectedAdIds: string[];
    services: ReturnType<typeof buildPromotionTariffsForApi>;
    payAmount: number;
  } | null>(null);
  const [frozenPromotionPayAmount, setFrozenPromotionPayAmount] = useState<number | null>(null);

  const fallbackCatalog = useMemo(() => {
    const out: AdvertisementItemModel[] = [];
    for (let i = 0; i < 40; i += 1) {
      out.push(buildAdvertisementFallbackCatalogItem(i));
    }
    return out;
  }, []);

  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs])
  );


  const myAds = useAdvertisementMyAdsPagination({
    selectedSortKey: 'default' satisfies AdvertisementSortKey,
    fullCatalogFallback: fallbackCatalog,
    selectedStatusId: 'all',
    searchQuery: '',
  });

  const items = useMemo<PromotionAdSelectItem[]>(
    () =>
      (myAds.loadedItems ?? []).map((x) => ({
        id: x.id,
        status: x.status,
        title: x.title,
        priceKind: x.priceKind,
        priceAmount: x.priceAmount,
        priceCurrency: x.priceCurrency,
        locationText: x.locationText,
        paidStatusCodes: x.paidStatusCodes,
        photoUrls: x.photoUrls,
      })),
    [myAds.loadedItems]
  );

  const selectedPackage = useMemo(() => {
    const selectedId = state.packages.selectedPackageId;
    return (
      PAID_SERVICES_MOCK_PACKAGES.find((pkg) => pkg.id === selectedId) ??
      PAID_SERVICES_MOCK_PACKAGES[0]
    );
  }, [state.packages.selectedPackageId]);
  const adsCount = selectedPackage.adsCount;
  const boostsCount = state.packages.boostsCount ?? adsCount;
  const appliedCalc = useMemo(
    () => buildAppliedCalculatorModel({ adsCount, boostsCount, draft: state.promotion }),
    [adsCount, boostsCount, state.promotion]
  );
  const appliedCalculatorRows = useMemo(
    () =>
      buildAppliedCalculatorRowsVm(appliedCalc.rows, {
        formatNumber: (value) => i18n.number(value),
        numberRowLabelByField: customText.numberRowLabelByField,
        numberRowFallbackLabel: customText.numberRowFallbackLabel,
        serviceLabelByField: customText.serviceLabelByField,
        serviceFallbackLabel: customText.serviceFallbackLabel,
      }).map((row) => ({
        rowKey: row.rowKey,
        label: row.label,
        value: row.variant.type === 'text' ? row.variant.value : i18n._(t`Да`),
      })),
    [
      appliedCalc.rows,
      customText.numberRowFallbackLabel,
      customText.numberRowLabelByField,
      customText.serviceFallbackLabel,
      customText.serviceLabelByField,
      i18n,
    ]
  );

  const pricingPerAdRaw =
    state.promotionAdSelection.pricingPerAd > 0
      ? state.promotionAdSelection.pricingPerAd
      : appliedCalc.perDaySom;

  const stateWithPricing = useMemo(
    () => ({
      ...state,
      promotionAdSelection: {
        ...state.promotionAdSelection,
        pricingPerAd: pricingPerAdRaw,
      },
    }),
    [pricingPerAdRaw, state]
  );
  const vm = useMemo(
    () =>
      buildPaidServicesPromotionAdSelectVm(
        stateWithPricing,
        items,
        i18n._(t`Рекламируется`)
      ),
    [i18n, items, stateWithPricing]
  );

  useFocusEffect(
    useCallback(() => {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion_ad_select.open',
        screen: 'PaidServicesPromotionAdSelect',
        target: 'Screen',
        selectedCount: vm.selectedAdIds.length,
        canContinue: vm.canContinue,
      });
      return () => {
        uiLogInfo('ui.action', {
          actionId: 'paid_services_promotion_ad_select.close',
          screen: 'PaidServicesPromotionAdSelect',
          target: 'Screen',
        });
      };
    }, [vm.canContinue, vm.selectedAdIds.length])
  );
  const handlers = useMemo(
    () =>
      createPromotionAdSelectionHandlers({
        vm,
        selectedMode: state.promotionAdSelection.selectedMode,
        dispatch,
      }),
    [dispatch, state.promotionAdSelection.selectedMode, vm]
  );
  const { reload: reloadMyAds } = myAds;

  const commitCheckoutSuccessFlags = useCallback(() => {
    const pending = pendingPromoteRef.current;
    if (!pending) return;
    const isPackage = pending.selectedAdIds.length > 1;
    dispatch({
      type: 'flowFlags/set',
      payload: {
        lastPaidServicesSuccessVariant: isPackage ? 'promotion_package' : 'promotion_single',
        lastPromotedAdId: isPackage ? null : (pending.selectedAdIds[0] ?? null),
      },
    });
    pendingPromoteRef.current = null;
    setFrozenPromotionPayAmount(null);
  }, [dispatch]);

  const finalizePromotionCheckoutSuccess = useCallback(() => {
    commitCheckoutSuccessFlags();
    void invalidateUserBalanceQueries(queryClient);
    void reloadMyAds();
    navigation.navigate(PAID_SERVICES_FLOW_ROUTER.Success);
  }, [commitCheckoutSuccessFlags, navigation, queryClient, reloadMyAds]);

  const onExternalBrowserFlowFailure = useCallback(
    (reason: 'timeout' | 'open-failed') => {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion_ad_select.external_pay.failure',
        screen: 'PaidServicesPromotionAdSelect',
        target: 'ExternalBrowser',
        reason,
      });
      Alert.alert(i18n._(t`Ошибка`), i18n._(t`Не удалось открыть страницу оплаты.`));
    },
    [i18n]
  );

  const { startWaiting, failFlow, openExternalUrls, stopWaiting } = useExternalBrowserFlow({
    onReturn: finalizePromotionCheckoutSuccess,
    onFailure: onExternalBrowserFlowFailure,
  });

  const onPressBack = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_promotion_ad_select.back.press',
      screen: 'PaidServicesPromotionAdSelect',
      target: 'HeaderBack',
    });
    navigation.goBack();
  }, [navigation]);

  const effectivePromotionPayAmount = frozenPromotionPayAmount ?? vm.totals.totalPrice;

  const promotionPaymentMethods = useMemo<PaymentMethodItem[]>(() => {
    const payAmount = effectivePromotionPayAmount;
    const isWalletInsufficient = walletBalance < payAmount;
    return [
      {
        id: 'paynet',
        title: 'PAYNET',
        icon: renderPaymentMethodIcon('paynet'),
        disabled: true,
        description: i18n._(t`Скоро будет доступно`),
      },
      {
        id: 'wallet',
        title: i18n._(t`Мой кошелёк`),
        icon: renderPaymentMethodIcon('wallet'),
        description: isWalletInsufficient
          ? `${formatSumAmount(i18n, walletBalance)} • ${i18n._(t`Недостаточно средств`)}`
          : formatSumAmount(i18n, walletBalance),
        disabled: isWalletInsufficient,
      },
      { id: 'click', title: 'ClickUZ', icon: renderPaymentMethodIcon('click') },
      { id: 'payme', title: 'Payme', icon: renderPaymentMethodIcon('payme') },
    ];
  }, [effectivePromotionPayAmount, i18n, walletBalance]);

  const promotionPaymentInitialMethodId = useMemo(() => {
    return walletBalance >= effectivePromotionPayAmount ? 'wallet' : 'payme';
  }, [effectivePromotionPayAmount, walletBalance]);

  const onClosePromotionPaymentModal = useCallback(() => {
    if (isPromoteSubmitting) return;
    hidePromotionPaymentModal();
    pendingPromoteRef.current = null;
    setFrozenPromotionPayAmount(null);
  }, [hidePromotionPaymentModal, isPromoteSubmitting]);

  const onToggleCheckoutTerms = useCallback(() => {
    dispatch({
      type: 'promotionAdSelection/set',
      payload: { checkoutTermsAccepted: !state.promotionAdSelection.checkoutTermsAccepted },
    });
  }, [dispatch, state.promotionAdSelection.checkoutTermsAccepted]);

  const onPressSupportFromCheckout = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_promotion_ad_select.support.press',
      screen: 'PaidServicesPromotionAdSelect',
      target: 'CheckoutSupportLink',
    });
    navigation.navigate(APP_ROUTER.Help as never);
  }, [navigation]);

  const onPressProceedToPayment = useCallback(() => {
    if (
      !vm.canContinue ||
      !state.promotionAdSelection.checkoutTermsAccepted ||
      isPromoteSubmitting ||
      promoteRequestInFlightRef.current
    ) {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion_ad_select.proceed_pay.blocked',
        screen: 'PaidServicesPromotionAdSelect',
        target: 'ProceedToPayment',
        canContinue: vm.canContinue,
        termsAccepted: state.promotionAdSelection.checkoutTermsAccepted,
        isSubmitting: isPromoteSubmitting,
      });
      return;
    }

    const services = buildPromotionTariffsForApi(state.promotion);
    if (services.length === 0) {
      Alert.alert(
        i18n._(t`Нельзя продолжить`),
        i18n._(t`Нет услуг для отправки на сервер. Проверьте выбор на предыдущем шаге (например, Reels пока не поддерживается).`)
      );
      return;
    }

    const selectableIds = filterSelectedAdIdsForPromotionApi(items, vm.selectedAdIds);
    if (selectableIds.length === 0) {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion_ad_select.proceed_pay.blocked_no_selectable',
        screen: 'PaidServicesPromotionAdSelect',
        target: 'ProceedToPayment',
        selectedRawCount: vm.selectedAdIds.length,
      });
      Alert.alert(
        i18n._(t`Нельзя продолжить`),
        i18n._(t`Среди выбранных нет объявлений, доступных для продвижения. Обновите список и выберите снова.`),
      );
      return;
    }
    if (selectableIds.length < vm.selectedAdIds.length) {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion_ad_select.proceed_pay.filtered_selection',
        screen: 'PaidServicesPromotionAdSelect',
        target: 'ProceedToPayment',
        beforeCount: vm.selectedAdIds.length,
        afterCount: selectableIds.length,
      });
      dispatch({
        type: 'promotionAdSelection/set',
        payload: {
          selectedAdIds: selectableIds,
          singleSelectedAdId:
            state.promotionAdSelection.selectedMode === 'single' ? (selectableIds[0] ?? null) : null,
        },
      });
    }

    uiLogInfo('ui.action', {
      actionId: 'paid_services_promotion_ad_select.proceed_pay.press',
      screen: 'PaidServicesPromotionAdSelect',
      target: 'ProceedToPayment',
      selectedCount: selectableIds.length,
    });

    const payAmount = pricingPerAdRaw * selectableIds.length;
    pendingPromoteRef.current = {
      selectedAdIds: selectableIds,
      services,
      payAmount,
    };
    setFrozenPromotionPayAmount(payAmount);
    showPromotionPaymentModal();
  }, [
    dispatch,
    i18n,
    isPromoteSubmitting,
    items,
    pricingPerAdRaw,
    showPromotionPaymentModal,
    state.promotion,
    state.promotionAdSelection.checkoutTermsAccepted,
    state.promotionAdSelection.selectedMode,
    vm.canContinue,
    vm.selectedAdIds,
  ]);

  const onSubmitPromotionPayment = useCallback(
    async (payload: PaymentMethodSubmitPayload) => {
      const pending = pendingPromoteRef.current;
      if (!pending || isPromoteSubmitting || promoteRequestInFlightRef.current) {
        return;
      }

      const apiMethod = mapPromotionUiPaymentMethodToApi(payload.methodId);
      if (!apiMethod) {
        Alert.alert(i18n._(t`Ошибка`), i18n._(t`Выберите способ оплаты.`));
        return;
      }

      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion_ad_select.payment.submit',
        screen: 'PaidServicesPromotionAdSelect',
        target: 'PaymentMethodModal',
        methodId: payload.methodId,
        apiMethod,
        selectedCount: pending.selectedAdIds.length,
      });

      hidePromotionPaymentModal();
      promoteRequestInFlightRef.current = true;
      setIsPromoteSubmitting(true);
      const idempotencyKey = generateIdempotencyKey();
      const preferredCurrency = 'UZS' as const;

      const apiSelectedIds = filterSelectedAdIdsForPromotionApi(items, pending.selectedAdIds);
      if (apiSelectedIds.length === 0) {
        uiLogInfo('ui.action', {
          actionId: 'paid_services_promotion_ad_select.promote.blocked_empty_after_guard',
          screen: 'PaidServicesPromotionAdSelect',
          target: 'PaymentMethodModal',
          pendingCount: pending.selectedAdIds.length,
        });
        Alert.alert(
          i18n._(t`Нельзя продолжить`),
          i18n._(t`Выбранные объявления больше не доступны для продвижения. Вернитесь и обновите выбор.`),
        );
        return;
      }
      if (apiSelectedIds.length < pending.selectedAdIds.length) {
        uiLogInfo('ui.action', {
          actionId: 'paid_services_promotion_ad_select.promote.filtered_pending_ids',
          screen: 'PaidServicesPromotionAdSelect',
          target: 'PaymentMethodModal',
          beforeCount: pending.selectedAdIds.length,
          afterCount: apiSelectedIds.length,
        });
      }

      try {
        const hasRedirect = (value: unknown): value is { redirectUrl: string } =>
          Boolean(value && typeof value === 'object' && 'redirectUrl' in value && typeof (value as { redirectUrl?: unknown }).redirectUrl === 'string');

        let result: { redirectUrl?: string; status?: string; orderId?: string; groupOrderId?: string };
        if (apiSelectedIds.length === 1) {
          const adId = apiSelectedIds[0];
          result = await adsApi.promoteAd(adId, {
            method: apiMethod,
            services: pending.services,
            idempotencyKey,
            preferredCurrency,
          });
        } else {
          result = await adsApi.promoteGroup({
            method: apiMethod,
            preferredCurrency,
            idempotencyKey,
            items: apiSelectedIds.map((adId) => ({ adId, services: pending.services })),
          });
        }

        const redirect = hasRedirect(result) ? result.redirectUrl.trim() : '';
        if (redirect) {
          startWaiting();
          const opened = await openExternalUrls([redirect]);
          if (!opened) {
            stopWaiting();
            failFlow();
          }
          return;
        }

        if (apiMethod === 'INTERNAL') {
          applyPromotionPayment({
            methodId: payload.methodId,
            payAmount: payload.payAmount,
            bonusEnabled: payload.bonusEnabled,
          });
        }

        finalizePromotionCheckoutSuccess();
      } catch (err) {
        const parsed = parseApiError(err, i18n._(t`Не удалось оформить продвижение`));
        uiLogInfo('ui.action', {
          actionId: 'paid_services_promotion_ad_select.promote.error',
          screen: 'PaidServicesPromotionAdSelect',
          target: 'PaymentMethodModal',
          message: parsed.message,
        });
        Alert.alert(i18n._(t`Ошибка`), parsed.message);
      } finally {
        promoteRequestInFlightRef.current = false;
        setIsPromoteSubmitting(false);
      }
    },
    [
      applyPromotionPayment,
      failFlow,
      hidePromotionPaymentModal,
      i18n,
      isPromoteSubmitting,
      items,
      finalizePromotionCheckoutSuccess,
      openExternalUrls,
      startWaiting,
      stopWaiting,
    ]
  );

  const copy = useMemo(
    () => ({
      title: i18n._(t`Продвижение — выбор объявления`),
      stepSubtitle: i18n._(t`Шаг 2`),
      stepTitle: i18n._(t`Шаг 2. Выберите объявления`),
      selectAllLabel: i18n._(t`Выбрать все`),
      disabledReasonLabel: i18n._(t`Недоступно для выбора`),
      calculatorTitle: i18n._(t`Стоимость продвижения`),
      calculatorPerDayLabel: customText.screenStrings.appliedPerDayLabel,
      calculatorPerAdLabel: i18n._(t`Сумма за объявление`),
      bonusRowLabel: i18n._(t`Бонусы`),
      termsCheckboxLabel: i18n._(t`Ознакомлен с условиями продвижения объявлений`),
      supportLinkLabel: i18n._(t`Написать в поддержку`),
      backLabel: i18n._(t`Назад`),
      proceedToPaymentLabel: i18n._(t`Перейти к оплате`),
    }),
    [customText.screenStrings.appliedPerDayLabel, i18n]
  );

  const totalSummaryLabel = useMemo(
    () => buildCheckoutServicesTotalLabel(i18n, vm.totals.selectedCount),
    [i18n, vm.totals.selectedCount]
  );
  const totalAmountFormatted = useMemo(
    () => formatSumAmount(i18n, vm.totals.totalPrice),
    [i18n, vm.totals.totalPrice]
  );
  const bonusAmountFormatted = useMemo(
    () => `+${formatSumAmount(i18n, PROMOTION_AD_SELECT_CHECKOUT_BONUS_SOM)}`,
    [i18n]
  );

  const customStyles = useCustomStyle(colors.settingsScreenCanvas);
  const stateModel = useMemo(() => {
    const hasLoading = myAds.isOverlayLoading || myAds.isListLoading;
    if (hasLoading) {
      return { status: 'loading' as const };
    }

    const hasError = Boolean(myAds.overlayErrorText || myAds.errorText);
    if (hasError) {
      return { status: 'error' as const };
    }

    if (vm.pageItems.length === 0) {
      return { status: 'empty' as const };
    }

    return { status: 'content' as const };
  }, [myAds.errorText, myAds.isListLoading, myAds.isOverlayLoading, myAds.overlayErrorText, vm.pageItems.length]);

  const onToggleItemLogged = useCallback(
    (adId: string) => {
      const row = vm.pageItems.find((x) => x.id === adId);
      if (row && !row.selectable) {
        const message =
          row.status === 'moderation'
            ? i18n._(t`Объявление на модерации — его нельзя выбрать для продвижения.`)
            : copy.disabledReasonLabel;
        showBriefHintToast(message);
        uiLogInfo('ui.action', {
          actionId: 'paid_services_promotion_ad_select.item.toggle.blocked',
          screen: 'PaidServicesPromotionAdSelect',
          target: 'AdCheckbox',
          adId,
          status: row.status,
        });
        return;
      }
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion_ad_select.item.toggle',
        screen: 'PaidServicesPromotionAdSelect',
        target: 'AdCheckbox',
        adId,
      });
      handlers.onToggleItem(adId);
    },
    [copy.disabledReasonLabel, handlers.onToggleItem, i18n, vm.pageItems]
  );

  const onToggleAllOnPageLogged = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_promotion_ad_select.select_all.toggle',
      screen: 'PaidServicesPromotionAdSelect',
      target: 'SelectAllCheckbox',
    });
    handlers.onToggleAllOnPage();
  }, [handlers.onToggleAllOnPage]);

  const canProceedToPayment =
    vm.canContinue && state.promotionAdSelection.checkoutTermsAccepted && !isPromoteSubmitting;

  const viewProps = useMemo(
    () => ({
      copy,
      customStyles,
      stateModel,
      onPressBack,
      onPressFooterBack: onPressBack,
      onPressProceedToPayment,
      canProceedToPayment,
      totalSummaryLabel,
      totalAmountFormatted,
      bonusAmountFormatted,
      checkoutTermsAccepted: state.promotionAdSelection.checkoutTermsAccepted,
      onToggleCheckoutTerms,
      onPressSupportLink: onPressSupportFromCheckout,
      selectedAdIds: vm.selectedAdIds,
      pageItems: vm.pageItems,
      onToggleItem: onToggleItemLogged,
      onToggleAllOnPage: onToggleAllOnPageLogged,

      calculatorRows: appliedCalculatorRows,
      calculatorPerDayValue: formatSumAmount(i18n, appliedCalc.perDaySom),
      calculatorPerAdValue: formatSumAmount(i18n, pricingPerAdRaw),
    }),
    [
      appliedCalc.perDaySom,
      appliedCalculatorRows,
      bonusAmountFormatted,
      canProceedToPayment,
      copy,
      customStyles,
      i18n,
      onPressBack,
      onPressProceedToPayment,
      onPressSupportFromCheckout,
      onToggleCheckoutTerms,
      state.promotionAdSelection.checkoutTermsAccepted,
      totalAmountFormatted,
      totalSummaryLabel,
      vm.pageItems,
      vm.selectedAdIds,
      onToggleAllOnPageLogged,
      onToggleItemLogged,
      pricingPerAdRaw,
      stateModel,
    ]
  );

  return (
    <>
      <PaidServicesPromotionAdSelectView {...viewProps} />
      <PaymentMethodModal
        visible={promotionPaymentModalVisible}
        onClose={onClosePromotionPaymentModal}
        title={i18n._(t`Оплата продвижения`)}
        payAmount={effectivePromotionPayAmount}
        walletAmount={walletBalance}
        bonusAmount={bonusBalance}
        methods={promotionPaymentMethods}
        initialMethodId={promotionPaymentInitialMethodId}
        onSubmit={onSubmitPromotionPayment}
      />
    </>
  );
}

export const PaidServicesPromotionAdSelectScreen = withRuntimeSafeScreen(
  PaidServicesPromotionAdSelectScreenBase,
  {
    ...runtimeSafeScreenDefaults,
    screenName: 'PaidServicesPromotionAdSelect',
    fallbackTitle: 'Paid services ad select runtime crash',
    alertTitle: 'Paid services ad select runtime crash',
  }
);
