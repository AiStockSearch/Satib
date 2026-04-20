import { useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { adsApi } from '@/api/ads';
import { mapDynamicAttributesToSearchParams } from '@/screens/CategoryFilters/domain/mapDynamicAttributesToSearchParams';

import { mapHomeSearchSortIdToPublicSort } from './mapHomeSearchSortIdToPublicSort';
import { marketToSearchDisplayCurrency } from './marketToSearchDisplayCurrency';
import { useDebouncedValue } from './useDebouncedValue';

const HOME_SEARCH_ADS_LIMIT = 20;
const HOME_SEARCH_DEBOUNCE_MS = 300;

export type UseHomeSearchAdsDataParams = {
  query: string;
  sortId?: string | null;
  locale: string;
  market: string;
  enabled?: boolean;
  /** UUID категории (`categoryId` в search). */
  categoryId?: string;
  /** Slug региона (`region` в search, через `location` в GetAdsParams). */
  region?: string;
  minPrice?: number | null;
  maxPrice?: number | null;
  dynamicAttributes?: Record<string, unknown>;
};

export function useHomeSearchAdsData(params: UseHomeSearchAdsDataParams) {
  const normalizedQuery = useMemo(() => params.query.trim(), [params.query]);
  const debouncedQuery = useDebouncedValue(normalizedQuery, HOME_SEARCH_DEBOUNCE_MS);
  const backendSortBy = useMemo(() => mapHomeSearchSortIdToPublicSort(params.sortId), [params.sortId]);
  const displayCurrency = useMemo(() => marketToSearchDisplayCurrency(params.market), [params.market]);

  const categoryId = (params.categoryId ?? '').trim();
  const region = (params.region ?? '').trim();
  const minPrice = params.minPrice != null && Number.isFinite(params.minPrice) ? params.minPrice : undefined;
  const maxPrice = params.maxPrice != null && Number.isFinite(params.maxPrice) ? params.maxPrice : undefined;
  const dynamicAttributes = useMemo(
    () => mapDynamicAttributesToSearchParams(params.dynamicAttributes ?? {}),
    [params.dynamicAttributes]
  );

  const hasStructuralFilters =
    categoryId.length > 0 ||
    region.length > 0 ||
    minPrice != null ||
    maxPrice != null ||
    Object.keys(dynamicAttributes).length > 0;

  const canSearch =
    params.enabled !== false && (debouncedQuery.length > 0 || hasStructuralFilters);

  const queryResult = useInfiniteQuery({
    queryKey: [
      'home-search',
      'ads',
      debouncedQuery,
      categoryId,
      region,
      minPrice ?? '',
      maxPrice ?? '',
      JSON.stringify(dynamicAttributes),
      displayCurrency,
      backendSortBy ?? 'views:desc',
      params.locale,
      params.market,
    ],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) =>
      adsApi.searchAds({
        query: debouncedQuery,
        sortBy: backendSortBy ?? 'views:desc',
        cursor: pageParam,
        limit: HOME_SEARCH_ADS_LIMIT,
        categoryId: categoryId || undefined,
        location: region || undefined,
        minPrice: minPrice ?? undefined,
        maxPrice: maxPrice ?? undefined,
        ...dynamicAttributes,
        displayCurrency,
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
