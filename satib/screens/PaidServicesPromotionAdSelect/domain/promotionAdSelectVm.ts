import type {
  AdvertisementItemModel,
} from '@/types/advertisementScreen.types';
import {
  buildListingAddressDisplay,
  buildListingPriceDisplay,
  buildListingPromotionTone,
  validateListingDisplayItem,
} from '@/domain/listingDisplay';
import type { PaidServicesFlowState } from '@/screens/PaidServices/flow/paidServicesFlowTypes';

import { buildAdSelectionTotals } from './adSelectionCalculator';
import {
  filterVisibleAds,
  isAdSelectable,
  toggleAllSelectableOnPage,
} from './adSelectionRules';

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
  items: PromotionAdSelectItem[],
  promotedBadgeText: string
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
        promotionBadgeText: item.status === 'advertised' ? promotedBadgeText : undefined,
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
