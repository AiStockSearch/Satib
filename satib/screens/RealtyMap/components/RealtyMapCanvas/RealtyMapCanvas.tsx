import { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, type Camera, type Region } from 'react-native-maps';
import ClusteredMapView from 'react-native-map-clustering';

import type { MapMarker as RealtyMapMarkerItem } from '@/api/ads/ads.types';
import type { RealtyMapCoordinate, RealtyMapRegion } from '@/screens/RealtyMap/RealtyMap.types';
import { uiLogInfo } from '@/core/logger';

import {
  buildRegionFromCoordinate,
  extractClusterCoordinates,
  isGesturePressBlocked,
  type ClusterPressMarkerPoint,
} from './RealtyMapCanvas.helpers';
import { RealtyMarker } from '../RealtyMarker/RealtyMarker';
import { RealtyMarkerBubble } from '../RealtyMarker/RealtyMarkerBubble';

type ClusterLeaf = {
  properties?: {
    index?: number;
  };
};

function resolveClusterLabel(leaves: ClusterLeaf[], markers: RealtyMapMarkerItem[]): string {
  let minPrice: number | null = null;
  let fallbackLabel: string | null = null;

  leaves.forEach((leaf) => {
    const markerIndex = leaf.properties?.index;
    const marker = typeof markerIndex === 'number' ? markers[markerIndex] : null;
    const priceValue = marker?.price ?? null;
    const priceLabel = marker?.priceLabel?.trim() || null;
    if (fallbackLabel == null && priceLabel) {
      fallbackLabel = priceLabel;
    }
    if (typeof priceValue === 'number' && Number.isFinite(priceValue)) {
      minPrice = minPrice == null ? priceValue : Math.min(minPrice, priceValue);
    }
  });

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
    const internalMapRef = useRef<MapView | null>(null);
    const superClusterRef = useRef<{ getLeaves?: (clusterId: number, limit: number) => ClusterLeaf[] } | null>(null);
    const skipNextMapPressRef = useRef(false);
    const isPanGestureRef = useRef(false);
    const markerPressResetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const lastAutoFocusedListingIdRef = useRef<string | null>(null);
    const currentRegionRef = useRef<Region>(initialRegion);
    const updateActiveListing = (listingId: string | null) => {
      onActiveListingChange?.(listingId);
    };

    const animateToCoordinate = useCallback(
      (coordinate: RealtyMapCoordinate, durationMs = 350) => {
        const nextRegion = buildRegionFromCoordinate(currentRegionRef.current, coordinate);
        internalMapRef.current?.animateToRegion(nextRegion, durationMs);
      },
      [],
    );

    const animateToRegion = useCallback((region: Region, durationMs = 350) => {
      internalMapRef.current?.animateToRegion(region, durationMs);
    }, []);

    const animateCamera = useCallback((camera: Partial<Camera>, durationMs = 180) => {
      internalMapRef.current?.animateCamera(camera, { duration: durationMs });
    }, []);

    const getCamera = useCallback(async (): Promise<Camera | null> => {
      const camera = await internalMapRef.current?.getCamera?.();
      return camera ?? null;
    }, []);
    const getCurrentRegion = useCallback((): Region | null => currentRegionRef.current ?? null, []);

    const fitToCoordinates = useCallback((coordinates: RealtyMapCoordinate[]) => {
      if (coordinates.length === 0) {
        return;
      }

      internalMapRef.current?.fitToCoordinates(coordinates, {
        animated: true,
        edgePadding: { top: 48, right: 48, bottom: 48, left: 48 },
      });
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

    const fitToClusterPoints = useCallback(
      (points: ClusterPressMarkerPoint[]) => {
        fitToCoordinates(extractClusterCoordinates(points));
      },
      [fitToCoordinates],
    );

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
      uiLogInfo('realty_map.canvas.cluster_counts', {
        markersInput: markers.length,
        clustersRendered: null,
        singleMarkersRendered: markers.length,
        multiClustersRendered: null,
      });
    }, [markers.length]);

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
        <ClusteredMapView
          ref={internalMapRef}
          style={style}
          testID={testID}
          initialRegion={initialRegion}
          animationEnabled
          radius={60}
          minPoints={2}
          scrollEnabled
          zoomEnabled
          zoomTapEnabled={false}
          rotateEnabled={false}
          pitchEnabled={false}
          superClusterRef={superClusterRef}
          renderCluster={(cluster) => {
            const clusterId = cluster.properties?.cluster_id as number | undefined;
            const pointCount = Number(cluster.properties?.point_count ?? 0);
            const leaves =
              clusterId != null ? superClusterRef.current?.getLeaves?.(clusterId, pointCount || Infinity) ?? [] : [];
            const clusterLabel = resolveClusterLabel(leaves, markers);

            return (
              <Marker
                key={`cluster-${cluster.id}`}
                coordinate={{
                  longitude: cluster.geometry.coordinates[0],
                  latitude: cluster.geometry.coordinates[1],
                }}
                onPress={cluster.onPress}
              >
                <RealtyMarkerBubble variant='cluster' count={pointCount} label={clusterLabel} />
              </Marker>
            );
          }}
          onPanDrag={() => {
            isPanGestureRef.current = true;
          }}
          onClusterPress={(_cluster, clusterPoints) => {
            markClusterOrMarkerPress();
            fitToClusterPoints(Array.isArray(clusterPoints) ? clusterPoints : []);
          }}
          onMapReady={onMapReady}
          onPress={(event) => {
            if (isGesturePressBlocked({ isPanGesture: isPanGestureRef.current, skipMapPress: skipNextMapPressRef.current })) {
              isPanGestureRef.current = false;
              return;
            }
            const targetCoordinate = event.nativeEvent.coordinate;
            animateToCoordinate(targetCoordinate);
            onMapPress?.(targetCoordinate);
          }}
          onRegionChangeComplete={(region) => {
            isPanGestureRef.current = false;
            currentRegionRef.current = region;
            onRegionChangeComplete(region);
          }}
        >
          {markers.map((marker) => (
            <Marker
              key={`marker-${marker.listingId}`}
              coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
              onPress={() => {
                markClusterOrMarkerPress();
                animateToCoordinate({ latitude: marker.latitude, longitude: marker.longitude });
                updateActiveListing(marker.listingId);
              }}
            >
              <RealtyMarker marker={marker} />
            </Marker>
          ))}
        </ClusteredMapView>
      </View>
    );
  },
);

RealtyMapCanvasInner.displayName = 'RealtyMapCanvas';

export const RealtyMapCanvas = memo(RealtyMapCanvasInner);
