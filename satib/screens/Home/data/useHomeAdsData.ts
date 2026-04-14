import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useMemo, useRef } from 'react';

import { adsApi } from '@/api/ads';
import { uiLogInfo } from '@/core/logger';

import type { HomeSectionItem } from '../Home.types';
import { HOME_ACCORDION_LIMIT, HOME_ADS_LIMIT, HOME_FEATURED_LIMIT } from '../constants/homeLimits';
import { mapAdToHomeItem } from '../domain';
import { mergeHomeFeedItems } from '../domain/mergeHomeFeedItems';
import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { HomeAdsMapperCopy } from '../hooks/HomeHooks.types';
import { buildHomePerfEvent } from '../perf/homePerfEvents';

export type UseHomeAdsDataOptions = {
  /** When false, featured + feed queries do not run (e.g. until categories tree settled). */
  enabled?: boolean;
  copy: HomeAdsMapperCopy;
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
  const FEED_REFETCH_ON_MOUNT_POLICY: true = true;
  const adsEnabled = options.enabled !== false;
  const copy = options.copy;
  const CRITICAL_STALE_TIME_MS = 2 * 60_000;
  const CRITICAL_GC_TIME_MS = 60 * 60_000;
  const perfRunIdRef = useRef(`home-ads-run-${Date.now()}`);
  const perfSessionIdRef = useRef(`home-ads-session-${Date.now()}`);

  const featuredQuery = useQuery({
    queryKey: ['home', 'featured', settings.market, settings.locale],
    queryFn: () => adsApi.getRecommendedAds(),
    enabled: adsEnabled,
    retry: 1,
    staleTime: CRITICAL_STALE_TIME_MS,
    gcTime: CRITICAL_GC_TIME_MS,
    refetchOnMount: FEED_REFETCH_ON_MOUNT_POLICY,
  });

  const adsFeedQuery = useInfiniteQuery({
    queryKey: ['home', 'ads-feed', settings.market, settings.locale],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) => adsApi.getAds({ limit: HOME_ADS_LIMIT, cursor: pageParam }),
    getNextPageParam: (lastPage) => {
      if (lastPage.hasMore === false) return undefined;
      return lastPage.nextCursor ?? undefined;
    },
    enabled: adsEnabled,
    retry: 1,
    staleTime: CRITICAL_STALE_TIME_MS,
    gcTime: CRITICAL_GC_TIME_MS,
    refetchOnMount: 'always',
  });

  const feedItemsRef = useRef<HomeSectionItem[]>([]);
  const mappedPagesCountRef = useRef(0);
  const mappedCopyRef = useRef<HomeAdsMapperCopy | null>(null);

  const featuredItems = useMemo(
    () =>
      (featuredQuery.data?.data ?? [])
        .slice(0, HOME_FEATURED_LIMIT)
        .map((ad, i) => mapAdToHomeItem(ad, i, copy, { listRowKey: `home-featured-${i}-${String(ad.id ?? i)}` })),
    [copy, featuredQuery.data?.data]
  );

  const feedItems = useMemo(() => {
    const pages = adsFeedQuery.data?.pages ?? [];
    const shouldResetToEmpty = pages.length === 0;
    if (shouldResetToEmpty) {
      feedItemsRef.current = [];
      mappedPagesCountRef.current = 0;
      mappedCopyRef.current = copy;
      return [];
    }

    const copyChanged = mappedCopyRef.current !== copy;
    const pagesCountChanged = pages.length !== mappedPagesCountRef.current;
    const shouldRemapAll = copyChanged || !pagesCountChanged || pages.length < mappedPagesCountRef.current;

    if (shouldRemapAll) {
      const remapped = pages.flatMap((page, pageIndex) =>
        (page.data ?? []).map((ad, rowIndex) =>
          mapAdToHomeItem(ad, pageIndex * 1_000_000 + rowIndex, copy, {
            listRowKey: `home-feed-${pageIndex}-${rowIndex}-${String(ad.id ?? rowIndex)}`,
          })
        )
      );

      feedItemsRef.current = remapped;
      mappedPagesCountRef.current = pages.length;
      mappedCopyRef.current = copy;
      return remapped;
    }

    const nextPagesChunk = pages.slice(mappedPagesCountRef.current);
    const nextItemsChunk = nextPagesChunk.flatMap((page, chunkPageIndex) => {
      const pageIndex = mappedPagesCountRef.current + chunkPageIndex;
      return (page.data ?? []).map((ad, rowIndex) =>
        mapAdToHomeItem(ad, pageIndex * 1_000_000 + rowIndex, copy, {
          listRowKey: `home-feed-${pageIndex}-${rowIndex}-${String(ad.id ?? rowIndex)}`,
        })
      );
    });
    const merged = mergeHomeFeedItems(feedItemsRef.current, nextItemsChunk);
    feedItemsRef.current = merged;
    mappedPagesCountRef.current = pages.length;
    mappedCopyRef.current = copy;
    return merged;
  }, [adsFeedQuery.data?.pages, copy]);

  const accordionVisibleCap = useMemo(() => Math.max(HOME_ACCORDION_LIMIT, feedItems.length), [feedItems.length]);
  const accordionItems = useMemo(() => (feedItems.length > 0 ? feedItems : featuredItems).slice(0, accordionVisibleCap), [
    accordionVisibleCap,
    featuredItems,
    feedItems,
  ]);
  const recommendationsItems = useMemo(() => feedItems, [feedItems]);

  const onLoadMoreRecommendations = () => {
    if (adsFeedQuery.hasNextPage && !adsFeedQuery.isFetchingNextPage) {
      const startedAtMs = Date.now();
      uiLogInfo(
        'home.perf',
        buildHomePerfEvent({
          event: 'home.perf.recommendations_append_start',
          scenario: 'load_more',
          runId: perfRunIdRef.current,
          sessionId: perfSessionIdRef.current,
          deviceClass: 'android_emulator',
          buildType: __DEV__ ? 'debug' : 'release',
          networkProfile: 'wifi',
          durationMs: 0,
        })
      );
      void adsFeedQuery.fetchNextPage().finally(() => {
        uiLogInfo(
          'home.perf',
          buildHomePerfEvent({
            event: 'home.perf.recommendations_append_done',
            scenario: 'load_more',
            runId: perfRunIdRef.current,
            sessionId: perfSessionIdRef.current,
            deviceClass: 'android_emulator',
            buildType: __DEV__ ? 'debug' : 'release',
            networkProfile: 'wifi',
            durationMs: Date.now() - startedAtMs,
          })
        );
      });
    }
  };

  const onRetry = () => {
    const startedAtMs = Date.now();
    uiLogInfo(
      'home.perf',
      buildHomePerfEvent({
        event: 'home.perf.refetch_start',
        scenario: 're_entry',
        runId: perfRunIdRef.current,
        sessionId: perfSessionIdRef.current,
        deviceClass: 'android_emulator',
        buildType: __DEV__ ? 'debug' : 'release',
        networkProfile: 'wifi',
        durationMs: 0,
      })
    );
    // Предсказуемая политика retry: не стартуем параллельные refetch, если уже идёт fetch.
    const refetchTasks: Array<Promise<unknown>> = [];
    if (!featuredQuery.isFetching) {
      refetchTasks.push(featuredQuery.refetch());
    }
    if (!adsFeedQuery.isFetching && !adsFeedQuery.isFetchingNextPage) {
      refetchTasks.push(adsFeedQuery.refetch());
    }
    void Promise.allSettled(refetchTasks).finally(() => {
      uiLogInfo(
        'home.perf',
        buildHomePerfEvent({
          event: 'home.perf.refetch_done',
          scenario: 're_entry',
          runId: perfRunIdRef.current,
          sessionId: perfSessionIdRef.current,
          deviceClass: 'android_emulator',
          buildType: __DEV__ ? 'debug' : 'release',
          networkProfile: 'wifi',
          durationMs: Date.now() - startedAtMs,
        })
      );
    });
  };

  const featuredLoading = featuredQuery.isLoading && featuredItems.length === 0;
  const featuredError = featuredQuery.isError;
  const adsLoading = adsFeedQuery.isLoading && feedItems.length === 0;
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
        isLoading: adsLoading,
        isError: adsError,
        isEmpty: !adsLoading && recommendationsItems.length === 0,
      },
    },
    isLoadingAny: featuredLoading || adsLoading,
    isFetchingAny: featuredQuery.isFetching || adsFeedQuery.isFetching,
    onRetry,
  };
}

