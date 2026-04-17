import { useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { adsApi } from '@/api/ads';

import { mapHomeSearchSortIdToPublicSort } from './mapHomeSearchSortIdToPublicSort';
import { useDebouncedValue } from './useDebouncedValue';

const HOME_SEARCH_ADS_LIMIT = 20;
const HOME_SEARCH_DEBOUNCE_MS = 300;

export type UseHomeSearchAdsDataParams = {
  query: string;
  sortId?: string | null;
  locale: string;
  market: string;
  enabled?: boolean;
};

export function useHomeSearchAdsData(params: UseHomeSearchAdsDataParams) {
  const normalizedQuery = useMemo(() => params.query.trim(), [params.query]);
  const debouncedQuery = useDebouncedValue(normalizedQuery, HOME_SEARCH_DEBOUNCE_MS);
  const backendSortBy = useMemo(() => mapHomeSearchSortIdToPublicSort(params.sortId), [params.sortId]);
  const canSearch = params.enabled !== false && debouncedQuery.length > 0;

  const queryResult = useInfiniteQuery({
    queryKey: ['home-search', 'ads', debouncedQuery, backendSortBy ?? 'views:desc', params.locale, params.market],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) =>
      adsApi.searchAds({
        query: debouncedQuery,
        sortBy: backendSortBy ?? 'views:desc',
        cursor: pageParam,
        limit: HOME_SEARCH_ADS_LIMIT,
      }),
    getNextPageParam: (lastPage) => {
      if (lastPage.hasMore === false) return undefined;
      return lastPage.nextCursor ?? undefined;
    },
    enabled: canSearch,
    retry: 1,
    staleTime: 60_000,
    gcTime: 30 * 60_000,
  });

  return {
    ...queryResult,
    normalizedQuery,
    debouncedQuery,
  };
}
