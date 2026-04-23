import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRoute } from '@react-navigation/native';
import type { Region } from 'react-native-maps';

import type { MapMarker } from '@/api/ads/ads.types';
import type { HomeStackParamList } from '@/navigation/types';
import { useMapMarkersQuery } from '@/screens/RealtyMap/data/useMapMarkersQuery';
import { useMapPointQuery } from '@/screens/RealtyMap/data/useMapPointQuery';
import { mergeMarkersByListingId } from '@/screens/RealtyMap/domain/mergeMarkersByListingId';
import { filterRealtyMarkers, type RealtySubcategoryFilter } from '@/screens/RealtyMap/domain/realtyCategoryFilter';
import { useRealtyMapController } from '@/screens/RealtyMap/hooks/useRealtyMapController';
import { MIN_CAMERA_ZOOM } from '@/screens/RealtyMap/RealtyMap.types';
import { requestUserGeolocation } from '@/utils/requestUserGeolocation';

import { RealtyMapScreen } from './RealtyMap.screen';

const DEFAULT_INITIAL_REGION: Region = {
  latitude: 41.2995,
  longitude: 69.2401,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

export const RealtyMapConnected = memo(function RealtyMapConnected() {
  const route = useRoute();
  const params = route.params as HomeStackParamList['RealtyMap'] | undefined;
  const selectedSubcategory: RealtySubcategoryFilter = params?.initialSubcategory ?? 'all';
  const mapRef = useRef<any>(null);
  const mergedMarkersRef = useRef<MapMarker[]>([]);
  const [viewportCycle, setViewportCycle] = useState(0);
  const [initialRegion, setInitialRegion] = useState<Region>(DEFAULT_INITIAL_REGION);
  const [pointPrefetchMarker, setPointPrefetchMarker] = useState<MapMarker | null>(null);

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

  const adjustZoom = useCallback(async (delta: number) => {
    if (!mapRef.current?.getCamera || !mapRef.current?.animateCamera) {
      return;
    }
    const camera = await mapRef.current.getCamera();
    const currentZoom = typeof camera?.zoom === 'number' ? camera.zoom : MIN_CAMERA_ZOOM;
    const nextZoom = Math.max(MIN_CAMERA_ZOOM, currentZoom + delta);
    mapRef.current.animateCamera({ ...camera, zoom: nextZoom }, { duration: 180 });
  }, []);

  const controller = useRealtyMapController({
    actions: {
      onMyLocation: () => {
        mapRef.current?.animateToRegion?.(initialRegion, 220);
      },
      onZoomIn: () => {
        void adjustZoom(1);
      },
      onZoomOut: () => {
        void adjustZoom(-1);
      },
      onMapPress: () => {
        setViewportCycle((prev) => prev + 1);
      },
    },
  });

  const markersQuery = useMapMarkersQuery({
    bbox: controller.debouncedBbox ?? { ne_lat: 0, ne_lng: 0, sw_lat: 0, sw_lng: 0 },
    subcategory: selectedSubcategory === 'all' ? '' : selectedSubcategory,
    zoomBucket: MIN_CAMERA_ZOOM + viewportCycle,
    enabled: controller.mapReady && Boolean(controller.debouncedBbox),
  });

  const markerDataset = useMemo(() => {
    const incoming = markersQuery.data ?? [];
    const realtyOnly = filterRealtyMarkers(incoming, selectedSubcategory);
    const merged = mergeMarkersByListingId(mergedMarkersRef.current, realtyOnly);
    mergedMarkersRef.current = merged;
    return merged;
  }, [markersQuery.data, selectedSubcategory]);

  const selectedListingId = controller.selectedListingId;

  useEffect(() => {
    if (!selectedListingId) {
      setPointPrefetchMarker(null);
      return;
    }
    const match = markerDataset.find((marker) => marker.listingId === selectedListingId) ?? null;
    setPointPrefetchMarker(match);
  }, [markerDataset, selectedListingId]);

  const pointQuery = useMapPointQuery({
    listingId: selectedListingId ?? '',
    enabled: Boolean(selectedListingId),
  });

  const runtimeController = useMemo(
    () => ({
      ...controller,
      markerDataset,
      selectedPoint: pointQuery.data ?? pointPrefetchMarker,
      isPointLoading: pointQuery.isLoading || pointQuery.isFetching,
    }),
    [controller, markerDataset, pointPrefetchMarker, pointQuery.data, pointQuery.isFetching, pointQuery.isLoading],
  );

  return <RealtyMapScreen controller={runtimeController} mapRef={mapRef} initialRegion={initialRegion} />;
});
