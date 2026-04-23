import { useQuery } from '@tanstack/react-query';

import { adsApi } from '@/api/ads';

import { realtyMapQueryKeys } from './realtyMapQueryKeys';

type UseMapPointQueryParams = {
  listingId: string;
  enabled?: boolean;
};

const POINT_STALE_TIME_MS = 60_000;
const POINT_GC_TIME_MS = 10 * 60_000;

export function useMapPointQuery({ listingId, enabled = true }: UseMapPointQueryParams) {
  const normalizedListingId = listingId.trim();

  return useQuery({
    queryKey: realtyMapQueryKeys.point(normalizedListingId),
    queryFn: () => adsApi.searchMapPoint({ listingId: normalizedListingId }),
    enabled: enabled && normalizedListingId.length > 0,
    staleTime: POINT_STALE_TIME_MS,
    gcTime: POINT_GC_TIME_MS,
    placeholderData: (prev) => prev,
    retry: 1,
  });
}
