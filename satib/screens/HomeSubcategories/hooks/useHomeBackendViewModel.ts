import { useCallback, useMemo } from 'react';

import type { SearchAdsFilterParams } from '@/api/ads';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

import type { HomeSectionItem, HomeViewModel } from '../Home.types';
import { useHomeAdsData } from '../data/useHomeAdsData';
import { useHomeSubcategoriesCategoriesData } from '../data/useHomeSubcategoriesCategoriesData';
import { HOME_ACCORDION_LIMIT } from '../constants/homeLimits';
import type { HomeBackendViewModelResult } from './HomeHooks.types';
import type { HomeBackendCopy } from './HomeHooks.types';

export type UseHomeBackendViewModelInput = HomeBackendCopy & {
  /** Родительская категория с главной (дети — субкатегории на этом экране). */
  parentCategoryId: string;
  /** Идентификатор сортировки (из SortingModal). */
  sortId?: string;
  /** Фильтры ленты из `CategoryFilters` / сохранённого поиска. */
  listFilterParams?: SearchAdsFilterParams;
};

function toSortedItems(items: HomeSectionItem[], copy: UseHomeBackendViewModelInput): HomeSectionItem[] {
  switch (copy.sortId) {
  case 'new':
    return [...items].sort((a, b) => b.title.localeCompare(a.title));
  case 'old':
    return [...items].sort((a, b) => a.title.localeCompare(b.title));
  }
  return items;
}

export function useHomeBackendViewModel(copy: UseHomeBackendViewModelInput): HomeBackendViewModelResult {
  const settings = useSatibRuntimeSettings();
  const categoriesData = useHomeSubcategoriesCategoriesData(settings, copy.parentCategoryId);
  const adsData = useHomeAdsData(settings, {
    enabled: Boolean(copy.parentCategoryId) && categoriesData.parentReady,
    copy: copy.adsCopy,
    scopeCategoryId: copy.parentCategoryId,
    sortId: copy.sortId,
    listFilterParams: copy.listFilterParams,
  });

  const accordionVisibleCap = useMemo(
    () => Math.max(HOME_ACCORDION_LIMIT, adsData.feedItems.length),
    [adsData.feedItems.length]
  );
  const vm = useMemo<HomeViewModel>(() => {
    return {
      title: copy.vmCopy.title,
      subtitle: copy.vmCopy.subtitle,
      categories: categoriesData.categories,
      accordionTitle: copy.vmCopy.accordionTitle,
      accordionItems: adsData.accordionItems.slice(0, accordionVisibleCap),
      featuredTitle: copy.vmCopy.featuredTitle,
      featuredItems: adsData.featuredItems,
      recommendationsTitle: copy.vmCopy.recommendationsTitle,
      recommendationsItems: toSortedItems(adsData.recommendationsItems, copy)
    };
  }, [
    accordionVisibleCap,
    adsData.accordionItems,
    adsData.featuredItems,
    adsData.recommendationsItems,
    categoriesData.categories,
    copy,
  ]);

  const isInitialLoading = categoriesData.isLoadingAny || !categoriesData.parentReady || adsData.isLoadingAny;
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
  }, [categoriesData.onRetry, adsData.onRetry]);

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
