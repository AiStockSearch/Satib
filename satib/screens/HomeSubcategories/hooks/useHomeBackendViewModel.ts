import { useCallback, useMemo } from 'react';

import type { SearchAdsFilterParams } from '@/api/ads';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

import { useHomeAdsData } from '../data/useHomeAdsData';
import { useHomeSubcategoriesCategoriesData } from '../data/useHomeSubcategoriesCategoriesData';
import { HOME_ACCORDION_LIMIT } from '../constants/homeLimits';
import { splitCategoriesByParity } from '@/screens/Home/domain/splitCategoriesByParity';
import type { HomeBackendCopy, HomeBackendViewModelResult, HomeViewModel } from '../HomeSubcategories.types';
import { getVisibleHomeSubcategoriesBlockKinds } from '../homeBlocksConfig';

const HIDDEN_BLOCK_STATUS = {
  isLoading: false,
  isError: false,
  isEmpty: true,
} as const;

export type UseHomeBackendViewModelInput = HomeBackendCopy & {
  /** Родительская категория с главной (дети — субкатегории на этом экране). */
  parentCategoryId: string;
  /** Идентификатор сортировки (из SortingModal). */
  sortId?: string;
  /** Фильтры ленты из `CategoryFilters` / сохранённого поиска. */
  listFilterParams?: SearchAdsFilterParams;
};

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
  const visibleKinds = getVisibleHomeSubcategoriesBlockKinds();
  const showSubcategories = visibleKinds.includes('subcategories');
  const showAccordion = visibleKinds.includes('accordion');
  const showFeatured = visibleKinds.includes('featured');
  const showRecommendations = visibleKinds.includes('recommendations');

  const accordionVisibleCap = useMemo(
    () => Math.max(HOME_ACCORDION_LIMIT, adsData.feedItems.length),
    [adsData.feedItems.length]
  );
  const vm = useMemo<HomeViewModel>(() => {
    const categoriesByParity = splitCategoriesByParity(categoriesData.categories);
    const categories = showSubcategories ? [...categoriesByParity.topRow, ...categoriesByParity.bottomRow] : [];

    return {
      title: copy.vmCopy.title,
      subtitle: copy.vmCopy.subtitle,
      categories,
      accordionTitle: copy.vmCopy.accordionTitle,
      accordionItems: showAccordion ? adsData.accordionItems.slice(0, accordionVisibleCap) : [],
      featuredTitle: copy.vmCopy.featuredTitle,
      featuredItems: showFeatured ? adsData.featuredItems : [],
      recommendationsTitle: copy.vmCopy.recommendationsTitle,
      recommendationsItems: showRecommendations ? adsData.recommendationsItems : []
    };
  }, [
    accordionVisibleCap,
    adsData.accordionItems,
    adsData.featuredItems,
    adsData.recommendationsItems,
    categoriesData.categories,
    copy,
    showSubcategories,
    showAccordion,
    showFeatured,
    showRecommendations,
  ]);

  const isInitialLoading = categoriesData.isLoadingAny || !categoriesData.parentReady || adsData.isLoadingAny;
  const isFetching = categoriesData.isFetchingAny || adsData.isFetchingAny;

  const isAllEmpty =
    !isInitialLoading &&
    (!showSubcategories || vm.categories.length === 0) &&
    (!showFeatured || vm.featuredItems.length === 0) &&
    (!showRecommendations || vm.recommendationsItems.length === 0) &&
    (!showAccordion || vm.accordionItems.length === 0);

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
        subcategories: showSubcategories ? categoriesData.status : HIDDEN_BLOCK_STATUS,
        featured: showFeatured ? adsData.status.featured : HIDDEN_BLOCK_STATUS,
        accordion: showAccordion ? adsData.status.accordion : HIDDEN_BLOCK_STATUS,
        recommendations: showRecommendations ? adsData.status.recommendations : HIDDEN_BLOCK_STATUS,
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
      showSubcategories,
      showAccordion,
      showFeatured,
      showRecommendations,
      vm,
    ]
  );
}
