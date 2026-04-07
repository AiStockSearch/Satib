import { useLingui } from '@lingui/react';
import { useMemo } from 'react';

import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

import type { HomeViewModel } from '../Home.types';
import { useHomeAdsData } from '../data/useHomeAdsData';
import { useHomeCategoriesData } from '../data/useHomeCategoriesData';
import { HOME_ACCORDION_LIMIT } from '../constants/homeLimits';

type HomeBlockStatus = {
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
};

export type HomeBackendViewModelResult = {
  vm: HomeViewModel;
  isInitialLoading: boolean;
  isFetching: boolean;
  isAllEmpty: boolean;
  canLoadMoreRecommendations: boolean;
  onLoadMoreRecommendations: () => void;
  onRetryAll: () => void;
  status: {
    subcategories: HomeBlockStatus;
    featured: HomeBlockStatus;
    accordion: HomeBlockStatus;
    recommendations: HomeBlockStatus;
  };
};

export function useHomeBackendViewModel(): HomeBackendViewModelResult {
  const { i18n } = useLingui();
  const settings = useSatibRuntimeSettings();
  const categoriesData = useHomeCategoriesData(settings);
  const adsData = useHomeAdsData(settings, { enabled: categoriesData.categoriesTreeReady });

  const accordionVisibleCap = useMemo(
    () => Math.max(HOME_ACCORDION_LIMIT, adsData.feedItems.length),
    [adsData.feedItems.length]
  );
  const vm = useMemo<HomeViewModel>(() => {
    return {
      title: i18n._('Главная'),
      subtitle: i18n._('Подборки по категориям и рекомендации'),
      categories: categoriesData.categories,
      accordionTitle: i18n._('Популярные предложения'),
      accordionItems: adsData.accordionItems.slice(0, accordionVisibleCap),
      featuredTitle: i18n._('Для вас'),
      featuredItems: adsData.featuredItems,
      recommendationsTitle: i18n._('Рекомендации для вас'),
      recommendationsItems: adsData.recommendationsItems,
    };
  }, [
    accordionVisibleCap,
    adsData.accordionItems,
    adsData.featuredItems,
    adsData.recommendationsItems,
    categoriesData.categories,
    i18n,
  ]);

  const isInitialLoading =
    categoriesData.isLoadingAny || !categoriesData.categoriesTreeReady || adsData.isLoadingAny;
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
