import { useQuery } from '@tanstack/react-query';

import { adsApi } from '@/api/ads';

import { realtyMapQueryKeys } from './realtyMapQueryKeys';

type UseMapPointQueryParams = {
  lat: number | null;
  lng: number | null;
  enabled?: boolean;
};

const POINT_STALE_TIME_MS = 60_000;
const POINT_GC_TIME_MS = 10 * 60_000;

export function useMapPointQuery({ lat, lng, enabled = true }: UseMapPointQueryParams) {
  const safeLat = Number(lat);
  const safeLng = Number(lng);
  const hasCoordinate = Number.isFinite(safeLat) && Number.isFinite(safeLng);
  const pointKey = hasCoordinate ? `${safeLat.toFixed(6)}:${safeLng.toFixed(6)}` : '';

  return useQuery({
    queryKey: realtyMapQueryKeys.point(pointKey),
    queryFn: () => adsApi.searchMapPoint({ lat: safeLat, lng: safeLng }),
    enabled: enabled && hasCoordinate,
    staleTime: POINT_STALE_TIME_MS,
    gcTime: POINT_GC_TIME_MS,
    placeholderData: (prev) => prev,
    retry: 1,
  });
}
