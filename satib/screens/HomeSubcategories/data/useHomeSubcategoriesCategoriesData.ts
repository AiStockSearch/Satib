import { useQuery } from '@tanstack/react-query';
import { useCallback, useMemo } from 'react';

import { categoriesApi } from '@/api/categories';
import { adsApi } from '@/api/ads';

import type { HomeCategory } from '../HomeSubcategories.types';
import { HOME_CATEGORY_LIMIT } from '../constants/homeLimits';
import { buildHomeCategory, type CategoryTreeNode } from '../domain';
import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

export type HomeSubcategoriesCategoriesData = {
  categories: HomeCategory[];
  /** Заголовок родительской категории с бэка (если есть). */
  hubTitle: string;
  parentReady: boolean;
  status: { isLoading: boolean; isError: boolean; isEmpty: boolean };
  isLoadingAny: boolean;
  isFetchingAny: boolean;
  onRetry: () => void;
};

export function useHomeSubcategoriesCategoriesData(
  settings: SatibRuntimeSettings,
  parentCategoryId: string
): HomeSubcategoriesCategoriesData {
  const parentQuery = useQuery({
    queryKey: [
      'home-subcategories',
      'parent',
      parentCategoryId,
      settings.market,
      settings.locale,
      settings.versionById,
    ],
    queryFn: () =>
      categoriesApi.getCategoryById({
        id: parentCategoryId,
        market: settings.market,
        locale: settings.locale,
        version: settings.versionById,
      }),
    enabled: Boolean(parentCategoryId),
    retry: 1,
    staleTime: 2 * 60 * 60 * 1000,
    gcTime: 0,
  });


  const childLeaves = useMemo(() => {
    const children = parentQuery.data?.children ?? [];
    return children.slice(0, HOME_CATEGORY_LIMIT);
  }, [parentQuery.data?.children]);

  const categoriesOffersQuery = useQuery({
    queryKey: [
      'home-subcategories',
      'children-offers',
      settings.market,
      settings.locale,
      parentCategoryId,
      childLeaves.map((x) => x.id).join('|'),
    ],
    enabled: childLeaves.length > 0,
    queryFn: async () => {
      return Promise.all(
        childLeaves.map(async (category, idx) => {
          const categoryAdsResult = await Promise.allSettled([adsApi.getAds({ categoryId: category.id, limit: 1 })]);
          const ad =
            categoryAdsResult[0]?.status === 'fulfilled' && categoryAdsResult[0].value.data.length > 0
              ? categoryAdsResult[0].value.data[0]
              : undefined;
          const node: CategoryTreeNode = {
            id: category.id,
            slug: category.slug,
            title: category.title,
            photo_url: category.photo_url,
            color: category.color,
            children: [],
          };
          return buildHomeCategory({ category: node, idx, backendTitle: category.title, ad });
        })
      );
    },
    retry: 1,
    staleTime: 60_000,
    gcTime: 30 * 60_000,
  });

  const categories = categoriesOffersQuery.data ?? [];
  const hubTitle = parentQuery.data?.title?.trim() ?? '';

  const isLoadingAny = parentQuery.isLoading || categoriesOffersQuery.isLoading;
  const isFetchingAny = parentQuery.isFetching || categoriesOffersQuery.isFetching;
  const isErrorAny = parentQuery.isError || categoriesOffersQuery.isError;

  const onRetry = useCallback(() => {
    if (!parentQuery.isFetching) {
      void parentQuery.refetch();
    }
    if (!categoriesOffersQuery.isFetching) {
      void categoriesOffersQuery.refetch();
    }
  }, [categoriesOffersQuery, parentQuery]);

  /** Без id родителя запрос отключён — не блокируем ленту объявлений через `!isFetched`. */
  const parentReady = !parentCategoryId || parentQuery.isFetched;

  return {
    categories,
    hubTitle,
    parentReady,
    status: {
      isLoading: parentQuery.isLoading || categoriesOffersQuery.isFetching,
      isError: isErrorAny,
      isEmpty: !isLoadingAny && categories.length === 0 && parentReady,
    },
    isLoadingAny,
    isFetchingAny,
    onRetry,
  };
}
