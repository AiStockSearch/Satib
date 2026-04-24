import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRoute } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';

import { adsApi, favoritesApi } from '@/api/ads';
import type { AdListItemDto, MapMarker, MapPoint } from '@/api/ads/ads.types';
import type { HomeStackParamList } from '@/navigation/types';
import { useMapMarkersQuery } from '@/screens/RealtyMap/data/useMapMarkersQuery';
import { useMapPointQuery } from '@/screens/RealtyMap/data/useMapPointQuery';
import { realtyMapQueryKeys } from '@/screens/RealtyMap/data/realtyMapQueryKeys';
import { mergeMarkersByListingId } from '@/screens/RealtyMap/domain/mergeMarkersByListingId';
import type { RealtySubcategoryFilter } from '@/screens/RealtyMap/domain/realtyCategoryFilter';
import { useRealtyMapController } from '@/screens/RealtyMap/hooks/useRealtyMapController';
import { MIN_CAMERA_ZOOM } from '@/screens/RealtyMap/RealtyMap.types';
import { useDetailsMapCard } from '@/screens/DetailsMap/hooks/useDetailsMapCard';
import { uiLogInfo, uiLogWarn } from '@/core/logger';
import { requestUserGeolocation } from '@/utils/requestUserGeolocation';

import type { RealtyMapCanvasHandle } from './components/RealtyMapCanvas/RealtyMapCanvas';
import { RealtyMapScreen } from './RealtyMap.screen';

type Region = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

const DEFAULT_INITIAL_REGION: Region = {
  latitude: 41.2995,
  longitude: 69.2401,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};
const ZOOM_STEP_RATIO = 0.7;
const MIN_REGION_DELTA = 0.0005;
const MAX_REGION_DELTA = 120;
const CATEGORY_PRELOAD_LIMIT = 200;
const UUID_V4_OR_V1_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function mapAdListItemToMapMarker(item: AdListItemDto): MapMarker | null {
  const lat = Number(item.latitude ?? item.locationSnapshot?.latitude ?? NaN);
  const lng = Number(item.longitude ?? item.locationSnapshot?.longitude ?? NaN);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return null;
  }
  return {
    listingId: item.id,
    latitude: lat,
    longitude: lng,
    price: typeof item.price === 'number' && Number.isFinite(item.price) ? item.price : null,
    currency: item.currency ?? null,
    priceLabel: null,
    categorySlug: null,
    subcategorySlug: null,
    isFavorite: false,
    title: item.title ?? null,
  };
}

function sanitizeUuid(value: string | undefined | null): string | undefined {
  const normalized = String(value ?? '').trim();
  if (normalized.length === 0) return undefined;
  return UUID_V4_OR_V1_REGEX.test(normalized) ? normalized : undefined;
}

export const RealtyMapConnected = memo(function RealtyMapConnected() {
  const route = useRoute();
  const params = route.params as HomeStackParamList['RealtyMap'] | undefined;
  const selectedSubcategory: RealtySubcategoryFilter = params?.initialSubcategory ?? 'all';
  const selectedCategoryId = sanitizeUuid(params?.categoryId);
  const selectedCategoryIdKey = selectedCategoryId ?? '';
  const canvasRef = useRef<RealtyMapCanvasHandle | null>(null);
  const mergedMarkersRef = useRef<MapMarker[]>([]);
  const [initialRegion, setInitialRegion] = useState<Region>(DEFAULT_INITIAL_REGION);
  const [pointPrefetchMarker, setPointPrefetchMarker] = useState<MapMarker | null>(null);
  const [favoriteOverrides, setFavoriteOverrides] = useState<Record<string, boolean>>({});

  const resolveAndSetInitialRegion = useCallback(async () => {
    const geo = await requestUserGeolocation();
    if (!geo.ok) {
      return;
    }
    setInitialRegion((prev) => ({
      ...prev,
      latitude: geo.latitude,
      longitude: geo.longitude,
    }));
  }, []);

  useEffect(() => {
    void resolveAndSetInitialRegion();
  }, [resolveAndSetInitialRegion]);

  const adjustZoom = useCallback((delta: number) => {
    if (!canvasRef.current) {
      return;
    }
    const currentRegion = canvasRef.current.getCurrentRegion() ?? initialRegion;
    const isZoomIn = delta > 0;
    const ratio = isZoomIn ? ZOOM_STEP_RATIO : 1 / ZOOM_STEP_RATIO;
    const nextLatitudeDelta = Math.max(
      MIN_REGION_DELTA,
      Math.min(MAX_REGION_DELTA, currentRegion.latitudeDelta * ratio),
    );
    const nextLongitudeDelta = Math.max(
      MIN_REGION_DELTA,
      Math.min(MAX_REGION_DELTA, currentRegion.longitudeDelta * ratio),
    );

    canvasRef.current.animateToRegion(
      {
        ...currentRegion,
        latitudeDelta: nextLatitudeDelta,
        longitudeDelta: nextLongitudeDelta,
      },
      180,
    );
  }, [initialRegion]);

  const controller = useRealtyMapController({
    actions: {
      onMyLocation: () => {
        canvasRef.current?.animateToRegion(initialRegion, 220);
      },
      onZoomIn: () => {
        adjustZoom(1);
      },
      onZoomOut: () => {
        adjustZoom(-1);
      },
    },
  });

  const markersQuery = useMapMarkersQuery({
    bbox: controller.debouncedBbox ?? { ne_lat: 0, ne_lng: 0, sw_lat: 0, sw_lng: 0 },
    categoryId: selectedCategoryId,
    subcategory: selectedSubcategory === 'all' ? undefined : selectedSubcategory,
    zoomBucket: MIN_CAMERA_ZOOM,
    enabled: controller.mapReady && Boolean(controller.debouncedBbox),
  });
  const initialCategoryQuery = useQuery({
    queryKey: realtyMapQueryKeys.categoryInitial(selectedCategoryIdKey),
    queryFn: async () => {
      if (!selectedCategoryId) return [];
      const response = await adsApi.searchAds({
        categoryId: selectedCategoryId,
        limit: CATEGORY_PRELOAD_LIMIT,
      });
      return response.data.map(mapAdListItemToMapMarker).filter((item): item is MapMarker => item != null);
    },
    enabled: Boolean(selectedCategoryId),
    staleTime: 60_000,
    gcTime: 10 * 60_000,
  });

  const markerDataset = useMemo(() => {
    const incoming =
      markersQuery.data ??
      (controller.mapReady ? [] : initialCategoryQuery.data ?? []);
    const merged = mergeMarkersByListingId(mergedMarkersRef.current, incoming);
    const withFavoriteOverrides = merged.map((marker) => {
      const override = favoriteOverrides[marker.listingId];
      return typeof override === 'boolean' ? { ...marker, isFavorite: override } : marker;
    });
    mergedMarkersRef.current = withFavoriteOverrides;
    return withFavoriteOverrides;
  }, [controller.mapReady, favoriteOverrides, initialCategoryQuery.data, markersQuery.data]);

  useEffect(() => {
    if (!__DEV__) return;
    uiLogInfo('realty_map.dataset.counts', {
      mapReady: controller.mapReady,
      hasDebouncedBbox: Boolean(controller.debouncedBbox),
      rawFromQuery: markersQuery.data?.length ?? 0,
      rawFromCategoryInit: initialCategoryQuery.data?.length ?? 0,
      mergedForRender: markerDataset.length,
      categoryId: selectedCategoryId,
      selectedSubcategory,
    });
  }, [
    controller.debouncedBbox,
    controller.mapReady,
    initialCategoryQuery.data?.length,
    markerDataset.length,
    markersQuery.data?.length,
    selectedCategoryId,
    selectedSubcategory,
  ]);

  const selectedListingId = controller.selectedListingId;

  useEffect(() => {
    if (!selectedListingId) {
      setPointPrefetchMarker(null);
      return;
    }
    const match = markerDataset.find((marker) => marker.listingId === selectedListingId) ?? null;
    setPointPrefetchMarker(match);
  }, [markerDataset, selectedListingId]);

  const selectedMarker = useMemo(
    () => markerDataset.find((marker) => marker.listingId === selectedListingId) ?? null,
    [markerDataset, selectedListingId],
  );

  const pointQuery = useMapPointQuery({
    lat: selectedMarker?.latitude ?? null,
    lng: selectedMarker?.longitude ?? null,
    enabled: Boolean(selectedListingId),
  });
  const detailsCardQuery = useDetailsMapCard(selectedListingId);
  const onToggleFavorite = useCallback(async (listingId: string, nextIsFavorite: boolean) => {
    const safeListingId = listingId.trim();
    if (!safeListingId) {
      return false;
    }
    setFavoriteOverrides((prev) => ({ ...prev, [safeListingId]: nextIsFavorite }));
    try {
      if (nextIsFavorite) {
        await favoritesApi.add(safeListingId);
      } else {
        await favoritesApi.remove(safeListingId);
      }
      return true;
    } catch (error) {
      setFavoriteOverrides((prev) => ({ ...prev, [safeListingId]: !nextIsFavorite }));
      uiLogWarn('realty_map.favorite.toggle_failed', {
        listingId: safeListingId,
        nextIsFavorite,
        errorMessage: error instanceof Error ? error.message : 'unknown',
      });
      return false;
    }
  }, []);

  const selectedPointWithFavorite = useMemo((): MapPoint | MapMarker | null => {
    const base = pointQuery.data ?? pointPrefetchMarker;
    if (!base || !selectedListingId) {
      return base ?? null;
    }
    const override = favoriteOverrides[selectedListingId];
    if (typeof override !== 'boolean') {
      return base;
    }
    return { ...base, isFavorite: override };
  }, [favoriteOverrides, pointPrefetchMarker, pointQuery.data, selectedListingId]);

  const selectedCardWithFavorite = useMemo(() => {
    const card = detailsCardQuery.card ?? null;
    if (!card || !selectedListingId) {
      return card;
    }
    const override = favoriteOverrides[selectedListingId];
    if (typeof override !== 'boolean') {
      return card;
    }
    return { ...card, isFavorite: override };
  }, [detailsCardQuery.card, favoriteOverrides, selectedListingId]);

  const runtimeController = useMemo(
    () => ({
      ...controller,
      markerDataset,
      selectedPoint: selectedPointWithFavorite,
      selectedCard: selectedCardWithFavorite,
      onToggleFavorite,
      isPointLoading: pointQuery.isLoading || pointQuery.isFetching || detailsCardQuery.isLoading,
    }),
    [
      controller,
      detailsCardQuery.isLoading,
      markerDataset,
      onToggleFavorite,
      pointQuery.isFetching,
      pointQuery.isLoading,
      selectedCardWithFavorite,
      selectedPointWithFavorite,
    ],
  );

  return <RealtyMapScreen controller={runtimeController} canvasRef={canvasRef} initialRegion={initialRegion} />;
});
