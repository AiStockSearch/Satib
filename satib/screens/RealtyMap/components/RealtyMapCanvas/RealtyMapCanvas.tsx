import { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { StyleSheet, View } from 'react-native';
import { Marker as YamapMarker, Yamap, type YamapRef } from 'react-native-yamap-plus';

import type { MapMarker as RealtyMapMarkerItem } from '@/api/ads/ads.types';
import { RealtyMarker, RealtyMarkerBubble } from '@/components/Molecules/RealtyMarker';
import type { RealtyMapCoordinate, RealtyMapRegion } from '@/screens/RealtyMap/RealtyMap.types';
import { uiLogInfo } from '@/core/logger';
import { clusterListingPinsAdaptive, mapDebugInfo } from '@/core/maps/fabric';

import { buildRegionFromCoordinate, isGesturePressBlocked } from './RealtyMapCanvas.helpers';

type Camera = {
  center?: { latitude: number; longitude: number };
  zoom?: number;
  pitch?: number;
  heading?: number;
};

type Region = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

type MapPressEvent = {
  nativeEvent: {
    coordinate?: { latitude: number; longitude: number };
    point?: { lat: number; lon: number };
  };
};

const MapView = Yamap as unknown as React.ComponentType<any>;
const Marker = YamapMarker as unknown as React.ComponentType<any>;

function resolveClusterLabelFromMemberIds(memberIds: string[], markers: RealtyMapMarkerItem[]): string {
  let minPrice: number | null = null;
  let fallbackLabel: string | null = null;

  for (const listingId of memberIds) {
    const marker = markers.find((m) => m.listingId === listingId);
    if (!marker) continue;
    const priceValue = marker.price ?? null;
    const priceLabel = marker.priceLabel?.trim() || null;
    if (fallbackLabel == null && priceLabel) {
      fallbackLabel = priceLabel;
    }
    if (typeof priceValue === 'number' && Number.isFinite(priceValue)) {
      minPrice = minPrice == null ? priceValue : Math.min(minPrice, priceValue);
    }
  }

  if (minPrice != null) {
    return String(minPrice);
  }

  return fallbackLabel ?? 'Цена по запросу';
}

export type RealtyMapCanvasHandle = {
  animateToCoordinate: (coordinate: RealtyMapCoordinate, durationMs?: number) => void;
  animateToRegion: (region: Region, durationMs?: number) => void;
  animateCamera: (camera: Partial<Camera>, durationMs?: number) => void;
  fitToCoordinates: (coordinates: RealtyMapCoordinate[]) => void;
  getCamera: () => Promise<Camera | null>;
  getCurrentRegion: () => Region | null;
};

export type RealtyMapCanvasProps = {
  testID?: string;
  style?: StyleProp<ViewStyle>;
  onMapReady: () => void;
  onMapPress?: (coordinate?: RealtyMapCoordinate) => void;
  onRegionChangeComplete: (region: RealtyMapRegion) => void;
  initialRegion?: Region;
  markers?: RealtyMapMarkerItem[];
  activeListingId?: string | null;
  onActiveListingChange?: (listingId: string | null) => void;
};

const INITIAL_REGION: Region = {
  latitude: 41.2995,
  longitude: 69.2401,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

const RealtyMapCanvasInner = forwardRef<RealtyMapCanvasHandle, RealtyMapCanvasProps>(
  function RealtyMapCanvasInner(
    {
      style,
      testID,
      onMapReady,
      onMapPress,
      onRegionChangeComplete,
      initialRegion = INITIAL_REGION,
      markers = [],
      activeListingId,
      onActiveListingChange,
    },
    ref,
  ) {
    const internalMapRef = useRef<YamapRef | null>(null);
    const skipNextMapPressRef = useRef(false);
    const isPanGestureRef = useRef(false);
    const markerPressResetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const lastAutoFocusedListingIdRef = useRef<string | null>(null);
    const currentRegionRef = useRef<Region>(initialRegion);
    const updateActiveListing = (listingId: string | null) => {
      onActiveListingChange?.(listingId);
    };

    const markerPins = useMemo(
      () =>
        markers.map((m) => ({
          id: m.listingId,
          latitude: m.latitude,
          longitude: m.longitude,
          priceLabel: m.priceLabel?.trim() ?? '',
          currencySymbol: m.currency ?? undefined,
        })),
      [markers],
    );

    const clusteredPins = useMemo(() => clusterListingPinsAdaptive(markerPins), [markerPins]);

    const animateToCoordinate = useCallback(
      (coordinate: RealtyMapCoordinate, durationMs = 350) => {
        const nextRegion = buildRegionFromCoordinate(currentRegionRef.current, coordinate);
        internalMapRef.current?.setCenter?.({ lat: nextRegion.latitude, lon: nextRegion.longitude }, 14);
      },
      [],
    );

    const animateToRegion = useCallback((region: Region, durationMs = 350) => {
      void durationMs;
      internalMapRef.current?.setCenter?.({ lat: region.latitude, lon: region.longitude }, 14);
    }, []);

    const animateCamera = useCallback((camera: Partial<Camera>, durationMs = 180) => {
      void durationMs;
      const center = camera.center;
      if (center) {
        internalMapRef.current?.setCenter?.({ lat: center.latitude, lon: center.longitude }, camera.zoom ?? 14);
      } else if (typeof camera.zoom === 'number') {
        internalMapRef.current?.setZoom?.(camera.zoom);
      }
    }, []);

    const getCamera = useCallback(async (): Promise<Camera | null> => {
      return null;
    }, []);
    const getCurrentRegion = useCallback((): Region | null => currentRegionRef.current ?? null, []);

    const fitToCoordinates = useCallback((coordinates: RealtyMapCoordinate[]) => {
      if (coordinates.length === 0) {
        return;
      }

      internalMapRef.current?.fitMarkers?.(
        coordinates.map((coordinate) => ({ lat: coordinate.latitude, lon: coordinate.longitude }))
      );
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        animateToCoordinate,
        animateToRegion,
        animateCamera,
        fitToCoordinates,
        getCamera,
        getCurrentRegion,
      }),
      [animateCamera, animateToCoordinate, animateToRegion, fitToCoordinates, getCamera, getCurrentRegion],
    );

    const markClusterOrMarkerPress = useCallback(() => {
      skipNextMapPressRef.current = true;
      if (markerPressResetTimeoutRef.current) {
        clearTimeout(markerPressResetTimeoutRef.current);
      }
      markerPressResetTimeoutRef.current = setTimeout(() => {
        skipNextMapPressRef.current = false;
      }, 140);
    }, []);

    const styles = useMemo(
      () =>
        StyleSheet.create({
          mapWrap: {
            flex: 1,
          },
        }),
      [],
    );

    useEffect(() => {
      if (!__DEV__) return;
      const multiClusters = clusteredPins.filter((p) => (p.clusterSize ?? 1) > 1).length;
      mapDebugInfo('marker.rendered', {
        screen: 'RealtyMap',
        engineKind: 'react-native-yamap-plus',
        markerKind: 'unknown',
        markersRendered: clusteredPins.length,
        markersInput: markers.length,
      });
      mapDebugInfo('cluster.computed', {
        screen: 'RealtyMap',
        engineKind: 'react-native-yamap-plus',
        reason: 'adaptive_precluster',
        markerKind: 'cluster',
        markersInput: markers.length,
        clustersRendered: multiClusters,
      });
      uiLogInfo('realty_map.canvas.cluster_counts', {
        markersInput: markers.length,
        clustersRendered: multiClusters,
        singleMarkersRendered: clusteredPins.length - multiClusters,
        multiClustersRendered: multiClusters,
      });
    }, [clusteredPins, markers.length]);

    useEffect(
      () => () => {
        if (markerPressResetTimeoutRef.current) {
          clearTimeout(markerPressResetTimeoutRef.current);
        }
      },
      [],
    );

    useEffect(() => {
      if (activeListingId == null) {
        lastAutoFocusedListingIdRef.current = null;
        return;
      }
      const activeMarker = markers.find((marker) => marker.listingId === activeListingId);
      if (!activeMarker) {
        return;
      }
      if (lastAutoFocusedListingIdRef.current === activeListingId) {
        return;
      }
      lastAutoFocusedListingIdRef.current = activeListingId;
      animateToCoordinate({ latitude: activeMarker.latitude, longitude: activeMarker.longitude });
    }, [activeListingId, animateToCoordinate, markers]);

    return (
      <View style={styles.mapWrap}>
        <MapView
          ref={internalMapRef}
          style={style}
          testID={testID}
          initialRegion={{ lat: initialRegion.latitude, lon: initialRegion.longitude, zoom: 14 }}
          scrollEnabled
          zoomEnabled
          zoomTapEnabled={false}
          rotateEnabled={false}
          pitchEnabled={false}
          onPanDrag={() => {
            isPanGestureRef.current = true;
          }}
          onMapLoaded={onMapReady}
          onMapPress={(event: MapPressEvent) => {
            if (isGesturePressBlocked({ isPanGesture: isPanGestureRef.current, skipMapPress: skipNextMapPressRef.current })) {
              isPanGestureRef.current = false;
              return;
            }
            const point = event.nativeEvent.coordinate ??
              (event.nativeEvent.point
                ? {
                    latitude: event.nativeEvent.point.lat,
                    longitude: event.nativeEvent.point.lon,
                  }
                : undefined);
            if (!point) {
              return;
            }
            const targetCoordinate = point;
            animateToCoordinate(targetCoordinate);
            onMapPress?.(targetCoordinate);
          }}
          onRegionChangeComplete={(region: Region) => {
            isPanGestureRef.current = false;
            currentRegionRef.current = region;
            mapDebugInfo('viewport.changed', {
              screen: 'RealtyMap',
              engineKind: 'react-native-yamap-plus',
              boundsHash: `${region.latitude.toFixed(4)}:${region.longitude.toFixed(4)}:${region.latitudeDelta.toFixed(4)}:${region.longitudeDelta.toFixed(4)}`,
            });
            onRegionChangeComplete(region);
          }}
        >
          {clusteredPins.map((pin) => {
            const clusterSize = pin.clusterSize ?? 1;
            const isCluster = clusterSize > 1 && (pin.memberIds?.length ?? 0) > 0;

            if (isCluster) {
              const memberIds = pin.memberIds ?? [];
              const clusterLabel = resolveClusterLabelFromMemberIds(memberIds, markers);
              const memberCoords = memberIds
                .map((id) => markers.find((m) => m.listingId === id))
                .filter((m): m is RealtyMapMarkerItem => m != null)
                .map((m) => ({ latitude: m.latitude, longitude: m.longitude }));

              return (
                <Marker
                  key={`cluster-${pin.id}`}
                  point={{ lat: pin.latitude, lon: pin.longitude }}
                  onPress={() => {
                    markClusterOrMarkerPress();
                    mapDebugInfo('marker.pressed', {
                      screen: 'RealtyMap',
                      engineKind: 'react-native-yamap-plus',
                      markerKind: 'cluster',
                      clusterId: pin.id,
                    });
                    fitToCoordinates(memberCoords);
                  }}
                >
                  <RealtyMarkerBubble variant='cluster' count={clusterSize} label={clusterLabel} />
                </Marker>
              );
            }

            const marker = markers.find((m) => m.listingId === pin.id);
            if (!marker) {
              return null;
            }

            return (
              <Marker
                key={`marker-${marker.listingId}`}
                point={{ lat: marker.latitude, lon: marker.longitude }}
                onPress={() => {
                  markClusterOrMarkerPress();
                  mapDebugInfo('marker.pressed', {
                    screen: 'RealtyMap',
                    engineKind: 'react-native-yamap-plus',
                    markerKind: 'single',
                    markerId: marker.listingId,
                  });
                  animateToCoordinate({ latitude: marker.latitude, longitude: marker.longitude });
                  updateActiveListing(marker.listingId);
                }}
              >
                <RealtyMarker marker={marker} />
              </Marker>
            );
          })}
        </MapView>
      </View>
    );
  },
);

RealtyMapCanvasInner.displayName = 'RealtyMapCanvas';

export const RealtyMapCanvas = memo(RealtyMapCanvasInner);
