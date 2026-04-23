import { useCallback, useEffect, useMemo, useState } from 'react';

import type { MapMarker } from '@/api/ads/ads.types';
import {
  clampBoundingBoxToLimits,
  serializeBoundingBox,
  type BoundingBox,
} from '@/screens/RealtyMap/domain/mapViewportGuards';
import {
  REALTY_MAP_BBOX_LIMITS,
  type RealtyMapCoordinate,
  REALTY_MAP_VIEWPORT_DEBOUNCE_MS,
  type RealtyMapAddressOption,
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

type RealtyMapControllerActions = {
  onMyLocation?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onMapPress?: (coordinate?: RealtyMapCoordinate) => void;
  onAddressSelect?: (address: RealtyMapAddressOption) => void;
};

type RealtyMapControllerOptions = {
  actions?: RealtyMapControllerActions;
};

export function useRealtyMapController(options?: RealtyMapControllerOptions): RealtyMapController {
  const [mapReady, setMapReady] = useState(false);
  const [bboxInput, setBboxInput] = useState<BoundingBox | null>(null);
  const [lastRegion, setLastRegion] = useState<RealtyMapRegion | null>(null);
  const [lastFetchBboxKey, setLastFetchBboxKey] = useState<string | null>(null);
  const [isAddressSearchVisible, setIsAddressSearchVisible] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<RealtyMapAddressOption | null>(null);
  const [selectedListingId, setSelectedListingId] = useState<string | null>(null);
  const [markerDataset] = useState<MapMarker[]>([]);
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
      setLastRegion(region);
      setBboxInput(clampedBbox);
    },
    [mapReady],
  );

  const onMyLocationPress = useCallback(() => {
    if (!mapReady) {
      return;
    }
    options?.actions?.onMyLocation?.();
  }, [mapReady, options?.actions]);

  const onZoomInPress = useCallback(() => {
    if (!mapReady) {
      return;
    }
    options?.actions?.onZoomIn?.();
  }, [mapReady, options?.actions]);

  const onZoomOutPress = useCallback(() => {
    if (!mapReady) {
      return;
    }
    options?.actions?.onZoomOut?.();
  }, [mapReady, options?.actions]);

  const onOpenAddressSearch = useCallback(() => {
    setIsAddressSearchVisible(true);
  }, []);

  const onCloseAddressSearch = useCallback(() => {
    setIsAddressSearchVisible(false);
  }, []);

  const onSelectAddress = useCallback(
    (address: RealtyMapAddressOption) => {
      if (!mapReady) {
        return;
      }
      setSelectedAddress(address);
      setIsAddressSearchVisible(false);
      options?.actions?.onAddressSelect?.(address);
    },
    [mapReady, options?.actions],
  );

  const onActiveListingChange = useCallback((listingId: string | null) => {
    setSelectedListingId(listingId);
  }, []);

  const onMapPress = useCallback(
    (coordinate?: RealtyMapCoordinate) => {
      if (mapReady && coordinate && lastRegion) {
        const recenteredRegion: RealtyMapRegion = {
          latitude: coordinate.latitude,
          longitude: coordinate.longitude,
          latitudeDelta: lastRegion.latitudeDelta,
          longitudeDelta: lastRegion.longitudeDelta,
        };
        const recenteredRawBbox = regionToBoundingBox(recenteredRegion);
        const recenteredBbox = clampBoundingBoxToLimits(recenteredRawBbox, REALTY_MAP_BBOX_LIMITS);
        setLastRegion(recenteredRegion);
        setBboxInput(recenteredBbox);
      }

      setSelectedListingId(null);
      options?.actions?.onMapPress?.(coordinate);
    },
    [lastRegion, mapReady, options?.actions],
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
      markerDataset,
      selectedListingId,
      isAddressSearchVisible,
      selectedAddress,
      onMapReady,
      onMapPress,
      onRegionChangeComplete,
      onActiveListingChange,
      onMyLocationPress,
      onZoomInPress,
      onZoomOutPress,
      onOpenAddressSearch,
      onCloseAddressSearch,
      onSelectAddress,
      debug: {
        lastFetchBboxKey,
      },
    }),
    [
      bboxInput,
      debouncedBbox,
      markerDataset,
      isAddressSearchVisible,
      lastFetchBboxKey,
      mapReady,
      onActiveListingChange,
      onCloseAddressSearch,
      onMapReady,
      onMapPress,
      onMyLocationPress,
      onOpenAddressSearch,
      onRegionChangeComplete,
      onSelectAddress,
      onZoomInPress,
      onZoomOutPress,
      selectedListingId,
      selectedAddress,
    ],
  );
}
