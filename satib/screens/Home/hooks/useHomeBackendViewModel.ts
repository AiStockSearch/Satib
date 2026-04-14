import { useMemo } from 'react';

import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

import type { HomeViewModel } from '../Home.types';
import { useHomeAdsData } from '../data/useHomeAdsData';
import { useHomeCategoriesData } from '../data/useHomeCategoriesData';
import { HOME_ACCORDION_LIMIT } from '../constants/homeLimits';
import { splitCategoriesByParity } from '../domain/splitCategoriesByParity';
import type { HomeBackendViewModelResult } from './HomeHooks.types';
import type { HomeBackendCopy } from './HomeHooks.types';

export function useHomeBackendViewModel(copy: HomeBackendCopy): HomeBackendViewModelResult {
  const settings = useSatibRuntimeSettings();
  const categoriesData = useHomeCategoriesData(settings);
  const adsData = useHomeAdsData(settings, { copy: copy.adsCopy });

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
      accordionItems: adsData.accordionItems.slice(0, accordionVisibleCap),
      featuredTitle: copy.vmCopy.featuredTitle,
      featuredItems: adsData.featuredItems,
      recommendationsTitle: copy.vmCopy.recommendationsTitle,
      recommendationsItems: adsData.recommendationsItems,
    };
  }, [
    accordionVisibleCap,
    adsData.accordionItems,
    adsData.featuredItems,
    adsData.recommendationsItems,
    categoriesData.categories,
    copy,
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

  const onRetryAll = () => {
    categoriesData.onRetry();
    adsData.onRetry();
  };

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
        featured: adsData.status.featured,
        accordion: adsData.status.accordion,
        recommendations: adsData.status.recommendations,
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
      vm,
    ]
  );
}
