import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';
import { useTheme } from '@shopify/restyle';

import { formatSumAmount } from '@/components/Modal/PaymentMethodModal/PaymentMethodModal.utils';
import type { AppRestyleTheme } from '@/theme';
import type {
  AdvertisementItemModel,
  AdvertisementSortKey,
} from '@/types/advertisementScreen.types';

import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { useFocusEffect } from '@react-navigation/native';
import { uiLogInfo } from '@/core/logger';
import { runtimeSafeScreenDefaults, withRuntimeSafeScreen } from '@/core/runtime';

import { buildAppliedCalculatorModel } from '@/screens/PaidServices/domain/paidServicesAppliedCalculator';
import { PAID_SERVICES_MOCK_PACKAGES } from '@/screens/PaidServices/domain/paidServicesMockPackages';
import { usePaidServicesFlow } from '@/screens/PaidServices/flow/PaidServicesFlowContext';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import type { PaidServicesStackParamList } from '@/screens/PaidServices/flow/PaidServicesFlowParamList';

import { useAdvertisementMyAdsPagination } from '@/screens/advertisement-screen/hooks/useAdvertisementMyAdsPagination';
import { buildAdvertisementFallbackCatalogItem } from '@/screens/advertisement-screen/advertisementCardStatusSpec';

import type { PromotionAdSelectItem } from './domain/promotionAdSelectVm';
import { buildPaidServicesPromotionAdSelectVm } from './domain/promotionAdSelectVm';
import { createPromotionAdSelectionHandlers } from './flow/promotionAdSelectionHandlers';

import { PaidServicesPromotionAdSelectView } from './PaidServicesPromotionAdSelect.screen';
import { buildAppliedCalculatorRowsVm } from '../PaidServicesPromotion/PaidServicesPromotion.config';
import { usePaidServicesPromotionCustomText } from '../PaidServicesPromotion/usePaidServicesPromotionCustomText';
import { useCustomStyle } from './hooks/useCustomStyle';

function PaidServicesPromotionAdSelectScreenBase() {
  const { i18n } = useLingui();
  const customText = usePaidServicesPromotionCustomText();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<PaidServicesStackParamList>>();
  const { state, dispatch } = usePaidServicesFlow();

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
  const onPressBack = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_promotion_ad_select.back.press',
      screen: 'PaidServicesPromotionAdSelect',
      target: 'HeaderBack',
    });
    navigation.goBack();
  }, [navigation]);

  const onPressContinue = useCallback(() => {
    if (!vm.canContinue) {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion_ad_select.continue.blocked',
        screen: 'PaidServicesPromotionAdSelect',
        target: 'ContinueButton',
      });
      return;
    }
    uiLogInfo('ui.action', {
      actionId: 'paid_services_promotion_ad_select.continue.press',
      screen: 'PaidServicesPromotionAdSelect',
      target: 'ContinueButton',
      selectedCount: vm.selectedAdIds.length,
    });
    navigation.navigate(PAID_SERVICES_FLOW_ROUTER.Success);
  }, [navigation, vm.canContinue, vm.selectedAdIds.length]);

  const copy = useMemo(
    () => ({
      title: i18n._(t`Продвижение — выбор объявления`),
      continueLabel: i18n._(t`Продолжить`),
      stepSubtitle: i18n._(t`Шаг 2`),
      stepTitle: i18n._(t`Шаг 2. Выберите объявления`),
      selectAllLabel: i18n._(t`Выбрать все`),
      selectedCountLabel: i18n._(t`Всего выбрано`),
      disabledReasonLabel: i18n._(t`Недоступно для выбора`),
      calculatorTitle: i18n._(t`Стоимость продвижения`),
      calculatorPerDayLabel: customText.screenStrings.appliedPerDayLabel,
      calculatorPerAdLabel: i18n._(t`Сумма за объявление`),
    }),
    [customText.screenStrings.appliedPerDayLabel, i18n]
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
      uiLogInfo('ui.action', {
        actionId: 'paid_services_promotion_ad_select.item.toggle',
        screen: 'PaidServicesPromotionAdSelect',
        target: 'AdCheckbox',
        adId,
      });
      handlers.onToggleItem(adId);
    },
    [handlers.onToggleItem]
  );

  const onToggleAllOnPageLogged = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_promotion_ad_select.select_all.toggle',
      screen: 'PaidServicesPromotionAdSelect',
      target: 'SelectAllCheckbox',
    });
    handlers.onToggleAllOnPage();
  }, [handlers.onToggleAllOnPage]);

  const viewProps = useMemo(
    () => ({
      copy,
      customStyles,
      stateModel,
      onPressBack,
      onPressContinue,
      canContinue: vm.canContinue,
      selectedAdIds: vm.selectedAdIds,
      pageItems: vm.pageItems,
      totals: vm.totals,
      onToggleItem: onToggleItemLogged,
      onToggleAllOnPage: onToggleAllOnPageLogged,

      calculatorRows: appliedCalculatorRows,
      calculatorPerDayValue: formatSumAmount(i18n, appliedCalc.perDaySom),
      calculatorPerAdValue: formatSumAmount(i18n, pricingPerAdRaw),
    }),
    [
      appliedCalc.perDaySom,
      appliedCalculatorRows,
      copy,
      customStyles,
      i18n,
      onPressBack,
      onPressContinue,
      vm.canContinue,
      vm.pageItems,
      vm.selectedAdIds,
      vm.totals,
      onToggleAllOnPageLogged,
      onToggleItemLogged,
      pricingPerAdRaw,
      stateModel,
    ]
  );

  return <PaidServicesPromotionAdSelectView {...viewProps} />;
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
