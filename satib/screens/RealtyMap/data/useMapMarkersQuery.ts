import { useQuery } from '@tanstack/react-query';

import { adsApi } from '@/api/ads';
import type { BoundingBox } from '@/screens/RealtyMap/domain/mapViewportGuards';
import { serializeBoundingBox } from '@/screens/RealtyMap/domain/mapViewportGuards';

import { realtyMapQueryKeys } from './realtyMapQueryKeys';

type UseMapMarkersQueryParams = {
  bbox: BoundingBox;
  categoryId?: string;
  subcategory?: string;
  zoomBucket?: number;
  enabled?: boolean;
};

const MARKERS_STALE_TIME_MS = 60_000;
const MARKERS_GC_TIME_MS = 10 * 60_000;

export function useMapMarkersQuery({
  bbox,
  categoryId,
  subcategory,
  zoomBucket = 0,
  enabled = true,
}: UseMapMarkersQueryParams) {
  const bboxKey = serializeBoundingBox(bbox);
  const normalizedCategoryId = (categoryId ?? '').trim();
  const normalizedSubcategory = (subcategory ?? '').trim();

  return useQuery({
    queryKey: realtyMapQueryKeys.markers(bboxKey, normalizedCategoryId, normalizedSubcategory, zoomBucket),
    queryFn: () =>
      adsApi.searchMap({
        ...bbox,
        categoryId: normalizedCategoryId.length > 0 ? normalizedCategoryId : undefined,
        subcategorySlug: normalizedSubcategory.length > 0 ? normalizedSubcategory : undefined,
      }),
    enabled,
    staleTime: MARKERS_STALE_TIME_MS,
    gcTime: MARKERS_GC_TIME_MS,
    placeholderData: (prev) => prev,
    retry: 1,
  });
}
