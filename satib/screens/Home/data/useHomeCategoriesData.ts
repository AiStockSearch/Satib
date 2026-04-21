import { useQuery } from '@tanstack/react-query';
import { useCallback, useMemo } from 'react';

import { categoriesApi } from '@/api/categories';

import type { HomeCategory } from '../Home.types';
import { HOME_CATEGORY_LIMIT } from '../constants/homeLimits';
import { buildHomeCategory, flattenTopLevelCategories, type CategoryTreeNode } from '../domain';
import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

export type HomeCategoriesData = {
  categories: HomeCategory[];
  /** Tree query settled at least once (success/error). Used to defer Home ads fan-out until after first tree response (M6 cold start). */
  categoriesTreeReady: boolean;
  status: { isLoading: boolean; isError: boolean; isEmpty: boolean };
  isLoadingAny: boolean;
  isFetchingAny: boolean;
  onRetry: () => void;
};

export function useHomeCategoriesData(settings: SatibRuntimeSettings): HomeCategoriesData {
  const categoriesTreeQuery = useQuery({
    queryKey: ['home', 'categories-tree', settings.market, settings.locale],
    queryFn: () =>
      categoriesApi.getCategoriesTree({
        market: settings.market,
        locale: settings.locale,
        version: settings.versionTree,
        normalizeDepth: 1,
      }),
    retry: 1,
    staleTime: 2 * 60 * 60 * 1000,
    gcTime: 2 * 60 * 60 * 1000,
  });

  const topCategories = useMemo(() => {
    if (!categoriesTreeQuery.data?.root) return [];
    return flattenTopLevelCategories(categoriesTreeQuery.data.root as CategoryTreeNode).slice(0, HOME_CATEGORY_LIMIT);
  }, [categoriesTreeQuery.data?.root]);

  // Без enrichment `getCategoryById`: title/photo_url/color берём только из дерева категорий.
  const categoriesOffersQuery = useQuery({
    queryKey: ['home', 'categories-offers', settings.market, settings.locale, topCategories.map((x) => x.id).join('|')],
    enabled: topCategories.length > 0,
    queryFn: async () => topCategories.map((category, idx) => buildHomeCategory({ category, idx, backendTitle: category.title })),
    retry: 1,
    staleTime: 30 * 60_000,
    gcTime: 2 * 60 * 60 * 1000,
  });

  const categories = categoriesOffersQuery.data ?? [];

  const isLoadingAny = categoriesTreeQuery.isLoading || categoriesOffersQuery.isLoading;
  const isFetchingAny = categoriesTreeQuery.isFetching || categoriesOffersQuery.isFetching;
  const isErrorAny = categoriesTreeQuery.isError || categoriesOffersQuery.isError;

  const onRetry = useCallback(() => {
    // Предсказуемая политика retry: не стартуем параллельные refetch, если уже идёт fetch.
    if (!categoriesTreeQuery.isFetching) {
      void categoriesTreeQuery.refetch();
    }
    if (!categoriesOffersQuery.isFetching) {
      void categoriesOffersQuery.refetch();
    }
  }, [
    categoriesOffersQuery.isFetching,
    categoriesOffersQuery.refetch,
    categoriesTreeQuery.isFetching,
    categoriesTreeQuery.refetch,
  ]);

  const categoriesTreeReady = categoriesTreeQuery.isFetched;

  return {
    categories,
    categoriesTreeReady,
    status: {
      isLoading: categoriesTreeQuery.isLoading || categoriesOffersQuery.isFetching,
      isError: isErrorAny,
      isEmpty: !isLoadingAny && categories.length === 0,
    },
    isLoadingAny,
    isFetchingAny,
    onRetry,
  };
}

