import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { adsApi } from '@/api/ads';
import { publicCursorAdsQueryShouldSendSort } from '@/api/ads/adsApi';
import { stableSearchAdsFilterKey, type SearchAdsFilterParams } from '@/api/ads/buildSearchAdsFilterParams';

import type { HomeSectionItem } from '../Home.types';
import { HOME_ACCORDION_LIMIT, HOME_ADS_LIMIT, HOME_FEATURED_LIMIT } from '../constants/homeLimits';
import { mapAdToHomeItem } from '../domain';
import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { HomeAdsMapperCopy } from '../hooks/HomeHooks.types';

export type UseHomeAdsDataOptions = {
  /** When false, featured + feed queries do not run (e.g. until categories tree settled). */
  enabled?: boolean;
  copy: HomeAdsMapperCopy;
  /** Область ленты: объявления внутри выбранной категории (экран субкатегорий). */
  scopeCategoryId?: string;
  /** Идентификатор сортировки/фильтра из SortingModal (client-side до появления backend параметров). */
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

  const backendSort = useMemo((): 'date_desc' | 'date_asc' | undefined => {
    if (sortId === 'new') return 'date_desc';
    if (sortId === 'old') return 'date_asc';
    return undefined;
  }, [sortId]);

  const sortQueryKeySegment = useMemo(() => {
    if (!publicCursorAdsQueryShouldSendSort()) return 'none';
    return backendSort ?? 'none';
  }, [backendSort]);

  const featuredQuery = useQuery({
    queryKey: scopeCategoryId
      ? ['home', 'featured', 'scoped', scopeCategoryId, settings.market, settings.locale, sortQueryKeySegment, adsFilterKey]
      : ['home', 'featured', settings.market, settings.locale, sortQueryKeySegment, adsFilterKey],
    queryFn: () =>
      scopeCategoryId
        ? adsApi
            .getAds({
              ...(listFilterParams ?? {}),
              categoryId: scopeCategoryId,
              limit: HOME_FEATURED_LIMIT,
              sort: backendSort,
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
      ? ['home', 'ads-feed', 'scoped', scopeCategoryId, settings.market, settings.locale, sortQueryKeySegment, adsFilterKey]
      : ['home', 'ads-feed', settings.market, settings.locale, sortQueryKeySegment, adsFilterKey],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) =>
      adsApi.searchAds({
        ...(listFilterParams ?? {}),
        ...(scopeCategoryId ? { categoryId: scopeCategoryId } : {}),
        limit: HOME_ADS_LIMIT,
        cursor: pageParam,
        sort: backendSort,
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

  const featuredItems = useMemo(
    () =>
      (featuredQuery.data?.data ?? [])
        .slice(0, HOME_FEATURED_LIMIT)
        .map((ad, i) => mapAdToHomeItem(ad, i, copy, { listRowKey: `home-featured-${i}-${String(ad.id ?? i)}` })),
    [copy, featuredQuery.data?.data]
  );

  const feedItems = useMemo(
    () =>
      (adsFeedQuery.data?.pages ?? []).flatMap((p, pageIndex) =>
        (p.data ?? []).map((ad, rowIndex) =>
          mapAdToHomeItem(ad, pageIndex * 1_000_000 + rowIndex, copy, {
            listRowKey: `home-feed-${pageIndex}-${rowIndex}-${String(ad.id ?? rowIndex)}`,
          })
        )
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

  const onLoadMoreRecommendations = () => {
    if (adsFeedQuery.hasNextPage && !adsFeedQuery.isFetchingNextPage) {
      void adsFeedQuery.fetchNextPage();
    }
  };

  const onRetry = () => {
    // Предсказуемая политика retry: не стартуем параллельные refetch, если уже идёт fetch.
    if (!featuredQuery.isFetching) {
      void featuredQuery.refetch();
    }
    if (!adsFeedQuery.isFetching && !adsFeedQuery.isFetchingNextPage) {
      void adsFeedQuery.refetch();
    }
  };

  const featuredLoading = featuredQuery.isLoading;
  const featuredError = featuredQuery.isError;
  const adsLoading = adsFeedQuery.isLoading;
  const adsError = adsFeedQuery.isError;

  return {
    featuredItems,
    feedItems,
    accordionItems,
    recommendationsItems,
    canLoadMoreRecommendations: Boolean(adsFeedQuery.hasNextPage),
    onLoadMoreRecommendations,
    status: {
      featured: {
        isLoading: featuredLoading,
        isError: featuredError,
        isEmpty: !featuredLoading && featuredItems.length === 0,
      },
      accordion: {
        isLoading: adsLoading,
        isError: adsError,
        isEmpty: !adsLoading && accordionItems.length === 0,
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

