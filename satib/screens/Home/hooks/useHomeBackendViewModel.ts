import { useCallback, useMemo } from 'react';

import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

import type { HomeViewModel } from '../Home.types';
import { useHomeAdsData } from '../data/useHomeAdsData';
import { useHomeCategoriesData } from '../data/useHomeCategoriesData';
import { HOME_ACCORDION_LIMIT } from '../constants/homeLimits';
import { splitCategoriesByParity } from '../domain/splitCategoriesByParity';
import { getVisibleHomeBlockKinds } from '../homeBlocksConfig';
import type { HomeBackendViewModelResult } from './HomeHooks.types';
import type { HomeBackendCopy } from './HomeHooks.types';

const HIDDEN_BLOCK_STATUS = {
  isLoading: false,
  isError: false,
  isEmpty: true,
} as const;

export function useHomeBackendViewModel(copy: HomeBackendCopy): HomeBackendViewModelResult {
  const settings = useSatibRuntimeSettings();
  const categoriesData = useHomeCategoriesData(settings);
  const adsData = useHomeAdsData(settings, { copy: copy.adsCopy });
  const visibleKinds = getVisibleHomeBlockKinds();
  const showAccordion = visibleKinds.includes('accordion');
  const showFeatured = visibleKinds.includes('featured');
  const showRecommendations = visibleKinds.includes('recommendations');

  const accordionVisibleCap = useMemo(
    () => Math.max(HOME_ACCORDION_LIMIT, adsData.feedItems.length),
    [adsData.feedItems.length]
  );
  const vm = useMemo<HomeViewModel>(() => {
    const categoriesByParity = splitCategoriesByParity(categoriesData.categories);

    return {
      title: copy.vmCopy.title,
      subtitle: copy.vmCopy.subtitle,
      categories: [...categoriesByParity.topRow, ...categoriesByParity.bottomRow],
      accordionTitle: copy.vmCopy.accordionTitle,
      accordionItems: showAccordion ? adsData.accordionItems.slice(0, accordionVisibleCap) : [],
      featuredTitle: copy.vmCopy.featuredTitle,
      featuredItems: showFeatured ? adsData.featuredItems : [],
      recommendationsTitle: copy.vmCopy.recommendationsTitle,
      recommendationsItems: showRecommendations ? adsData.recommendationsItems : [],
    };
  }, [
    accordionVisibleCap,
    adsData.accordionItems,
    adsData.featuredItems,
    adsData.recommendationsItems,
    categoriesData.categories,
    copy.adsCopy,
    copy.vmCopy,
    showAccordion,
    showFeatured,
    showRecommendations,
  ]);

  const hasCriticalContent = vm.featuredItems.length > 0 || vm.recommendationsItems.length > 0;
  const isInitialLoading = adsData.isLoadingAny && !hasCriticalContent;
  const isFetching = categoriesData.isFetchingAny || adsData.isFetchingAny;

  const isAllEmpty =
    !isInitialLoading &&
    vm.categories.length === 0 &&
    vm.featuredItems.length === 0 &&
    vm.recommendationsItems.length === 0 &&
    vm.accordionItems.length === 0;

  const onRetryAll = useCallback(() => {
    categoriesData.onRetry();
    adsData.onRetry();
  }, [adsData.onRetry, categoriesData.onRetry]);

  return useMemo(
    () => ({
      vm,
      isInitialLoading,
      isFetching,
      isAllEmpty,
      canLoadMoreRecommendations: adsData.canLoadMoreRecommendations,
      onLoadMoreRecommendations: adsData.onLoadMoreRecommendations,
      onRetryAll,
      status: {
        subcategories: categoriesData.status,
        featured: showFeatured ? adsData.status.featured : HIDDEN_BLOCK_STATUS,
        accordion: showAccordion ? adsData.status.accordion : HIDDEN_BLOCK_STATUS,
        recommendations: showRecommendations ? adsData.status.recommendations : HIDDEN_BLOCK_STATUS,
        reels: HIDDEN_BLOCK_STATUS,
        promoSlot: HIDDEN_BLOCK_STATUS,
      },
    }),
    [
      adsData.canLoadMoreRecommendations,
      adsData.onLoadMoreRecommendations,
      adsData.status,
      categoriesData.status,
      isAllEmpty,
      isFetching,
      isInitialLoading,
      onRetryAll,
      showAccordion,
      showFeatured,
      showRecommendations,
      vm,
    ]
  );
}
