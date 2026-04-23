import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  clampBoundingBoxToLimits,
  serializeBoundingBox,
  type BoundingBox,
} from '@/screens/RealtyMap/domain/mapViewportGuards';
import {
  REALTY_MAP_BBOX_LIMITS,
  REALTY_MAP_VIEWPORT_DEBOUNCE_MS,
  type RealtyMapController,
  type RealtyMapRegion,
} from '@/screens/RealtyMap/RealtyMap.types';

function regionToBoundingBox(region: RealtyMapRegion): BoundingBox {
  const latHalf = region.latitudeDelta / 2;
  const lngHalf = region.longitudeDelta / 2;

  return {
    ne_lat: region.latitude + latHalf,
    ne_lng: region.longitude + lngHalf,
    sw_lat: region.latitude - latHalf,
    sw_lng: region.longitude - lngHalf,
  };
}

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => clearTimeout(timeoutId);
  }, [delayMs, value]);

  return debouncedValue;
}

export function useRealtyMapController(): RealtyMapController {
  const [mapReady, setMapReady] = useState(false);
  const [bboxInput, setBboxInput] = useState<BoundingBox | null>(null);
  const [lastFetchBboxKey, setLastFetchBboxKey] = useState<string | null>(null);
  const debouncedBbox = useDebouncedValue(bboxInput, REALTY_MAP_VIEWPORT_DEBOUNCE_MS);

  const onMapReady = useCallback(() => {
    setMapReady(true);
  }, []);

  const onRegionChangeComplete = useCallback(
    (region: RealtyMapRegion) => {
      if (!mapReady) {
        return;
      }

      const rawBbox = regionToBoundingBox(region);
      const clampedBbox = clampBoundingBoxToLimits(rawBbox, REALTY_MAP_BBOX_LIMITS);
      setBboxInput(clampedBbox);
    },
    [mapReady],
  );

  useEffect(() => {
    if (!debouncedBbox) {
      setLastFetchBboxKey(null);
      return;
    }

    setLastFetchBboxKey(serializeBoundingBox(debouncedBbox));
  }, [debouncedBbox]);

  return useMemo(
    () => ({
      mapReady,
      bboxInput,
      debouncedBbox,
      onMapReady,
      onRegionChangeComplete,
      debug: {
        lastFetchBboxKey,
      },
    }),
    [bboxInput, debouncedBbox, lastFetchBboxKey, mapReady, onMapReady, onRegionChangeComplete],
  );
}
