import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { adsApi } from '@/api/ads';
import { stableSearchAdsFilterKey, type SearchAdsFilterParams } from '@/api/ads/buildSearchAdsFilterParams';

import { mapHomeSubcategoriesSortIdToPublicSort } from './mapHomeSubcategoriesSortIdToPublicSort';
import type { HomeAdsMapperCopy, HomeSectionItem } from '../HomeSubcategories.types';
import { HOME_ACCORDION_LIMIT, HOME_ADS_LIMIT, HOME_FEATURED_LIMIT } from '../constants/homeLimits';
import { mapAdToHomeItem } from '../domain';
import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

export type UseHomeAdsDataOptions = {
  /** When false, featured + feed queries do not run (e.g. until categories tree settled). */
  enabled?: boolean;
  copy: HomeAdsMapperCopy;
  /** Область ленты: объявления внутри выбранной категории (экран субкатегорий). */
  scopeCategoryId?: string;
  /** Идентификатор сортировки из SortingModal → `sort` query через `mapHomeSubcategoriesSortIdToPublicSort`. */
  sortId?: string;
  /** Фильтры из сохранённого поиска (CategoryFilters) — уходят в query + в queryKey. */
  listFilterParams?: SearchAdsFilterParams;
};

export type HomeAdsData = {
  featuredItems: HomeSectionItem[];
  feedItems: HomeSectionItem[];
  accordionItems: HomeSectionItem[];
  recommendationsItems: HomeSectionItem[];
  canLoadMoreRecommendations: boolean;
  onLoadMoreRecommendations: () => void;
  status: {
    featured: { isLoading: boolean; isError: boolean; isEmpty: boolean };
    accordion: { isLoading: boolean; isError: boolean; isEmpty: boolean };
    recommendations: { isLoading: boolean; isError: boolean; isEmpty: boolean };
  };
  isLoadingAny: boolean;
  isFetchingAny: boolean;
  onRetry: () => void;
};

export function useHomeAdsData(settings: SatibRuntimeSettings, options: UseHomeAdsDataOptions): HomeAdsData {
  const adsEnabled = options.enabled !== false;
  const copy = options.copy;
  const scopeCategoryId = options.scopeCategoryId;
  const sortId = options.sortId;
  const listFilterParams = options.listFilterParams;

  const adsFilterKey = useMemo(() => stableSearchAdsFilterKey(listFilterParams), [listFilterParams]);

  const backendSortBy = useMemo(() => mapHomeSubcategoriesSortIdToPublicSort(sortId), [sortId]);

  const featuredQuery = useQuery({
    queryKey: scopeCategoryId
      ? ['home', 'featured', 'scoped', scopeCategoryId, settings.market, settings.locale, backendSortBy ?? 'views:desc', adsFilterKey]
      : ['home', 'featured', settings.market, settings.locale, backendSortBy ?? 'views:desc', adsFilterKey],
    queryFn: () =>
      scopeCategoryId
        ? adsApi
            .getAds({
              ...(listFilterParams ?? {}),
              categoryId: scopeCategoryId,
              limit: HOME_FEATURED_LIMIT,
            })
            .then((page) => ({
              data: page.data,
            }))
        : adsApi.getRecommendedAds(),
    enabled: adsEnabled,
    retry: 1,
    staleTime: 60_000,
    gcTime: 30 * 60_000,
  });

  const adsFeedQuery = useInfiniteQuery({
    queryKey: scopeCategoryId
      ? ['home', 'ads-feed', 'scoped', scopeCategoryId, settings.market, settings.locale, backendSortBy ?? 'views:desc', adsFilterKey]
      : ['home', 'ads-feed', settings.market, settings.locale, backendSortBy ?? 'views:desc', adsFilterKey],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) =>
      adsApi.searchAds({
        ...(listFilterParams ?? {}),
        ...(scopeCategoryId ? { categoryId: scopeCategoryId } : {}),
        limit: HOME_ADS_LIMIT,
        cursor: pageParam,
        sortBy: backendSortBy ?? 'views:desc',
      }),
    getNextPageParam: (lastPage) => {
      if (lastPage.hasMore === false) return undefined;
      return lastPage.nextCursor ?? undefined;
    },
    enabled: adsEnabled,
    retry: 1,
    staleTime: 60_000,
    gcTime: 30 * 60_000,
  });
  const [hideLoadMoreByResponse, setHideLoadMoreByResponse] = useState(false);

  useEffect(() => {
    setHideLoadMoreByResponse(false);
  }, [scopeCategoryId, settings.market, settings.locale, backendSortBy, adsFilterKey]);

  const featuredItems = useMemo(
    () =>
      (featuredQuery.data?.data ?? [])
        .slice(0, HOME_FEATURED_LIMIT)
        .map((ad, i) => mapAdToHomeItem(ad, i, copy, { listRowKey: `home-featured-${i}-${String(ad.id ?? i)}` })),
    [copy, featuredQuery.data?.data]
  );

  console.warn('adsFeedQuery.data?.pages', adsFeedQuery.data?.pages);

  const feedItems = useMemo(
    () =>
      (adsFeedQuery.data?.pages ?? []).flatMap((p, pageIndex) =>{
        return (p.data ?? []).map((ad, rowIndex) =>{
          return mapAdToHomeItem(ad, pageIndex * 1_000_000 + rowIndex, copy, {
            listRowKey: `home-feed-${pageIndex}-${rowIndex}-${String(ad.id ?? rowIndex)}`,
          })}
        )}
      ),
    [adsFeedQuery.data?.pages, copy]
  );

  const accordionVisibleCap = useMemo(() => Math.max(HOME_ACCORDION_LIMIT, feedItems.length), [feedItems.length]);
  const accordionItems = useMemo(() => (feedItems.length > 0 ? feedItems : featuredItems).slice(0, accordionVisibleCap), [
    accordionVisibleCap,
    featuredItems,
    feedItems,
  ]);
  const recommendationsItems = useMemo(() => feedItems, [feedItems]);

  const canLoadMoreRecommendations = Boolean(adsFeedQuery.hasNextPage) && !hideLoadMoreByResponse;
  const onLoadMoreRecommendations = useCallback(async () => {
    if (!canLoadMoreRecommendations || adsFeedQuery.isFetchingNextPage) {
      return;
    }

    const prevPagesCount = adsFeedQuery.data?.pages.length ?? 0;
    try {
      const result = await adsFeedQuery.fetchNextPage();
      const pages = result.data?.pages ?? [];
      const hasAppendedPage = pages.length > prevPagesCount;
      const appendedPage = hasAppendedPage ? pages[pages.length - 1] : undefined;
      const appendedItemsCount = Array.isArray(appendedPage?.data) ? appendedPage.data.length : 0;

      if (!hasAppendedPage || appendedItemsCount === 0) {
        setHideLoadMoreByResponse(true);
      }
    } catch {
      setHideLoadMoreByResponse(true);
    }
  }, [adsFeedQuery, canLoadMoreRecommendations]);

  const onRetry = useCallback(() => {
    // Предсказуемая политика retry: не стартуем параллельные refetch, если уже идёт fetch.
    if (!featuredQuery.isFetching) {
      void featuredQuery.refetch();
    }
    if (!adsFeedQuery.isFetching && !adsFeedQuery.isFetchingNextPage) {
      void adsFeedQuery.refetch();
    }
  }, [adsFeedQuery, featuredQuery]);

  const featuredLoading = featuredQuery.isLoading;
  const adsLoading = adsFeedQuery.isLoading;
  const adsError = adsFeedQuery.isError;

  return {
    featuredItems,
    feedItems,
    accordionItems,
    recommendationsItems,
    canLoadMoreRecommendations,
    onLoadMoreRecommendations,
    status: {
      featured: {
        isLoading: false,
        isError: false,
        isEmpty: false,
      },
      accordion: {
        isLoading: false,
        isError: false,
        isEmpty: true,
      },
      recommendations: {
        isLoading: adsLoading || adsFeedQuery.isFetchingNextPage,
        isError: adsError,
        isEmpty: !adsLoading && recommendationsItems.length === 0,
      },
    },
    isLoadingAny: featuredLoading || adsLoading,
    isFetchingAny: featuredQuery.isFetching || adsFeedQuery.isFetching,
    onRetry,
  };
}

