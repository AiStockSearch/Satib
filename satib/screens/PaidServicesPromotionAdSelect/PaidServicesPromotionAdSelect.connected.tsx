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

import { buildAppliedCalculatorModel } from '@/screens/PaidServices/domain/paidServicesAppliedCalculator';
import { PAID_SERVICES_MOCK_PACKAGES } from '@/screens/PaidServices/domain/paidServicesMockPackages';
import { usePaidServicesFlow } from '@/screens/PaidServices/flow/PaidServicesFlowContext';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import type { PaidServicesStackParamList } from '@/screens/PaidServices/flow/PaidServicesFlowParamList';
import type {
  PaidServicesFlowAction,
  PaidServicesFlowState,
} from '@/screens/PaidServices/flow/paidServicesFlowTypes';

import { useAdvertisementMyAdsPagination } from '@/screens/advertisement-screen/hooks/useAdvertisementMyAdsPagination';
import { buildAdvertisementFallbackCatalogItem } from '@/screens/advertisement-screen/advertisementCardStatusSpec';

import { buildAdSelectionTotals } from './domain/adSelectionCalculator';
import {
  filterVisibleAds,
  isAdSelectable,
  toggleAllSelectableOnPage,
} from './domain/adSelectionRules';
import {
  buildListingAddressDisplay,
  buildListingPriceDisplay,
  buildListingPromotionTone,
  validateListingDisplayItem,
} from '@/domain/listingDisplay';

import { PaidServicesPromotionAdSelectView } from './PaidServicesPromotionAdSelect.screen';
import { buildAppliedCalculatorRowsVm } from '../PaidServicesPromotion/PaidServicesPromotion.config';
import { usePaidServicesPromotionCustomText } from '../PaidServicesPromotion/usePaidServicesPromotionCustomText';
import { useCustomStyle } from './hooks/useCustomStyle';

export type PromotionAdSelectItem = {
  id: string;
  status: AdvertisementItemModel['status'] | 'archived' | 'deleted';
  title: string;
  priceKind?: NonNullable<AdvertisementItemModel['priceKind']>;
  priceAmount?: number;
  priceCurrency?: string;
  locationText?: string;
  paidStatusCodes?: string[];
  photoUrls?: string[];
};

export type PromotionAdSelectPageItem = {
  id: string;
  status: PromotionAdSelectItem['status'];
  title: string;
  selectable: boolean;
  checked: boolean;
  display: {
    images: string[];
    price: ReturnType<typeof buildListingPriceDisplay>;
    address: ReturnType<typeof buildListingAddressDisplay>;
    promotionTone: ReturnType<typeof buildListingPromotionTone>;
    promotionBadgeText?: string;
    statusText: string;
  };
};

export type PromotionAdSelectVm = {
  visibleItems: PromotionAdSelectItem[];
  pageItems: PromotionAdSelectPageItem[];
  selectedAdIds: string[];
  totals: ReturnType<typeof buildAdSelectionTotals>;
  canContinue: boolean;
};

export function buildPaidServicesPromotionAdSelectVm(
  state: PaidServicesFlowState,
  items: PromotionAdSelectItem[]
): PromotionAdSelectVm {
  const visibleItems = filterVisibleAds(items);
  const {
    pageState: { page, pageSize },
    selectedAdIds,
    pricingPerAd,
  } = state.promotionAdSelection;
  const safePage = Math.max(1, page);
  const pageOffset = (safePage - 1) * pageSize;
  const pageItems = visibleItems.slice(pageOffset, pageOffset + pageSize);
  const selectedSet = new Set(selectedAdIds);
  const pageItemsVm = pageItems.map((item) => {
    const paidStatusCodes = Array.isArray(item.paidStatusCodes) ? item.paidStatusCodes : [];
    const rawPrice = buildListingPriceDisplay({
      mode: item.priceKind ?? 'missing',
      amount: item.priceAmount,
      currency: item.priceCurrency,
      paidStatusCodes,
    });
    const rawAddress = buildListingAddressDisplay({
      addressRaw: item.locationText,
    });
    const normalized = validateListingDisplayItem({
      id: item.id,
      titleText: item.title,
      images: item.photoUrls,
      addressText: rawAddress.text,
    });

    return {
      id: normalized.value.id,
      status: item.status,
      title: normalized.value.titleText,
      selectable: isAdSelectable(item.status),
      checked: selectedSet.has(item.id),
      display: {
        images: normalized.value.images,
        price: rawPrice,
        address: {
          ...rawAddress,
          text: normalized.value.addressText,
        },
        promotionTone: buildListingPromotionTone({
          promotedNow: item.status === 'advertised',
          paidStatusCodes,
        }),
        promotionBadgeText: item.status === 'advertised' ? 'Рекламируется' : undefined,
        statusText: item.status,
      },
    };
  });
  const totals = buildAdSelectionTotals({
    perAdPrice: pricingPerAd,
    selectedCount: selectedAdIds.length,
  });

  return {
    visibleItems,
    pageItems: pageItemsVm,
    selectedAdIds,
    totals,
    canContinue: totals.selectedCount > 0,
  };
}

export function buildNextSelectedAdIdsOnItemToggle(params: {
  pageItems: PromotionAdSelectPageItem[];
  selectedAdIds: string[];
  selectedMode: PaidServicesFlowState['promotionAdSelection']['selectedMode'];
  adId: string;
}): string[] {
  const { pageItems, selectedAdIds, selectedMode, adId } = params;
  const targetItem = pageItems.find((item) => item.id === adId);
  if (!targetItem || !targetItem.selectable) {
    return selectedAdIds;
  }

  if (selectedMode === 'single') {
    return [adId];
  }

  const selectedSet = new Set(selectedAdIds);
  if (selectedSet.has(adId)) {
    selectedSet.delete(adId);
  } else {
    selectedSet.add(adId);
  }
  return Array.from(selectedSet);
}

export function buildNextSelectedAdIdsOnToggleAll(params: {
  pageItems: PromotionAdSelectPageItem[];
  selectedAdIds: string[];
}): string[] {
  return toggleAllSelectableOnPage(params.pageItems, params.selectedAdIds);
}

export function createPromotionAdSelectionHandlers(params: {
  vm: PromotionAdSelectVm;
  selectedMode: PaidServicesFlowState['promotionAdSelection']['selectedMode'];
  dispatch: React.Dispatch<PaidServicesFlowAction>;
}) {
  const { vm, selectedMode, dispatch } = params;

  const onToggleItem = (adId: string) => {
    const nextSelectedAdIds = buildNextSelectedAdIdsOnItemToggle({
      pageItems: vm.pageItems,
      selectedAdIds: vm.selectedAdIds,
      selectedMode,
      adId,
    });

    if (nextSelectedAdIds === vm.selectedAdIds) {
      return;
    }

    dispatch({
      type: 'promotionAdSelection/set',
      payload: {
        selectedAdIds: nextSelectedAdIds,
        singleSelectedAdId: selectedMode === 'single' ? (nextSelectedAdIds[0] ?? null) : null,
      },
    });
  };

  const onToggleAllOnPage = () => {
    const nextSelectedAdIds = buildNextSelectedAdIdsOnToggleAll({
      pageItems: vm.pageItems,
      selectedAdIds: vm.selectedAdIds,
    });
    if (nextSelectedAdIds === vm.selectedAdIds) {
      return;
    }

    dispatch({
      type: 'promotionAdSelection/set',
      payload: {
        selectedAdIds: nextSelectedAdIds,
        singleSelectedAdId: selectedMode === 'single' ? (nextSelectedAdIds[0] ?? null) : null,
      },
    });
  };

  return {
    onToggleItem,
    onToggleAllOnPage,
  };
}

export function PaidServicesPromotionAdSelectScreen() {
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
    () => buildPaidServicesPromotionAdSelectVm(stateWithPricing, items),
    [items, stateWithPricing]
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
    navigation.goBack();
  }, [navigation]);

  const onPressContinue = useCallback(() => {
    if (!vm.canContinue) {
      return;
    }
    navigation.navigate(PAID_SERVICES_FLOW_ROUTER.Success);
  }, [navigation, vm.canContinue]);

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
      onToggleItem: handlers.onToggleItem,
      onToggleAllOnPage: handlers.onToggleAllOnPage,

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
      handlers.onToggleAllOnPage,
      handlers.onToggleItem,
      pricingPerAdRaw,
      stateModel,
    ]
  );

  return <PaidServicesPromotionAdSelectView {...viewProps} />;
}
