import React, { forwardRef, memo, useEffect, useMemo, useState } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, type Region } from 'react-native-maps';

import type { MapMarker as RealtyMapMarkerItem } from '@/api/ads/ads.types';
import type { RealtyMapCoordinate, RealtyMapRegion } from '@/screens/RealtyMap/RealtyMap.types';

import { RealtyClusterCardCarousel } from '../RealtyClusterCardCarousel/RealtyClusterCardCarousel';
import { RealtyMarker } from '../RealtyMarker/RealtyMarker';

export type RealtyMapCanvasRef = MapView;

type MarkerCluster = {
  id: string;
  latitude: number;
  longitude: number;
  markers: RealtyMapMarkerItem[];
};

export type RealtyMapCanvasProps = {
  testID?: string;
  style?: StyleProp<ViewStyle>;
  mapRef?: React.RefObject<RealtyMapCanvasRef | null>;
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

function clusterMarkers(markers: RealtyMapMarkerItem[]): MarkerCluster[] {
  const groupedByCoordinate = new Map<string, MarkerCluster>();

  for (const marker of markers) {
    const coordinateKey = `${marker.latitude.toFixed(4)}:${marker.longitude.toFixed(4)}`;
    const existing = groupedByCoordinate.get(coordinateKey);
    if (existing) {
      existing.markers.push(marker);
      continue;
    }

    groupedByCoordinate.set(coordinateKey, {
      id: coordinateKey,
      latitude: marker.latitude,
      longitude: marker.longitude,
      markers: [marker],
    });
  }

  return Array.from(groupedByCoordinate.values());
}

const RealtyMapCanvasInner = forwardRef<RealtyMapCanvasRef | null, RealtyMapCanvasProps>(
  function RealtyMapCanvasInner(
    {
      style,
      testID,
      mapRef,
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
    const [clusterItems, setClusterItems] = useState<RealtyMapMarkerItem[]>([]);
    const [clusterActiveIndex, setClusterActiveIndex] = useState(0);
    const markerClusters = useMemo(() => clusterMarkers(markers), [markers]);
    const updateActiveListing = (listingId: string | null) => {
      onActiveListingChange?.(listingId);
    };

    const styles = useMemo(
      () =>
        StyleSheet.create({
          mapWrap: {
            flex: 1,
          },
          clusterMarker: {
            minWidth: 34,
            minHeight: 34,
            borderRadius: 17,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#2F80ED',
            borderWidth: 1,
            borderColor: '#FFFFFF',
          },
          clusterMarkerCount: {
            color: '#FFFFFF',
            fontSize: 13,
            lineHeight: 14,
            fontWeight: '700',
          },
        }),
      [],
    );

    useEffect(() => {
      if (activeListingId === null) {
        setClusterItems([]);
        setClusterActiveIndex(0);
        return;
      }
      if (typeof activeListingId !== 'string' || activeListingId.length === 0) {
        return;
      }

      const matchingCluster = markerClusters.find((cluster) =>
        cluster.markers.some((marker) => marker.listingId === activeListingId),
      );
      if (!matchingCluster) {
        return;
      }

      const nextActiveIndex = matchingCluster.markers.findIndex((marker) => marker.listingId === activeListingId);
      if (nextActiveIndex < 0) {
        return;
      }

      if (matchingCluster.markers.length <= 1) {
        setClusterItems([]);
        return;
      }

      setClusterItems((previousClusterItems) => {
        const isSameCluster =
          previousClusterItems.length === matchingCluster.markers.length &&
          previousClusterItems.every((item, index) => item.listingId === matchingCluster.markers[index]?.listingId);

        return isSameCluster ? previousClusterItems : matchingCluster.markers;
      });
      setClusterActiveIndex(nextActiveIndex);
    }, [activeListingId, markerClusters]);

    return (
      <View style={styles.mapWrap}>
        <MapView
          ref={mapRef ?? ref}
          style={style}
          testID={testID}
          initialRegion={initialRegion}
          onMapReady={onMapReady}
          onPress={(event) => onMapPress?.(event.nativeEvent.coordinate)}
          onRegionChangeComplete={onRegionChangeComplete}
        >
          {markerClusters.map((cluster, index) => {
            const isCluster = cluster.markers.length > 1;
            if (isCluster) {
              return (
                <Marker
                  key={`cluster-${cluster.id}`}
                  coordinate={{ latitude: cluster.latitude, longitude: cluster.longitude }}
                  onPress={() => {
                    setClusterItems(cluster.markers);
                    setClusterActiveIndex(0);
                    updateActiveListing(cluster.markers[0]?.listingId ?? null);
                  }}
                >
                  <Pressable
                    testID={`realty-map-cluster-${index}`}
                    style={styles.clusterMarker}
                    onPress={() => {
                      setClusterItems(cluster.markers);
                      setClusterActiveIndex(0);
                      updateActiveListing(cluster.markers[0]?.listingId ?? null);
                    }}
                  >
                    <Text style={styles.clusterMarkerCount}>{cluster.markers.length}</Text>
                  </Pressable>
                </Marker>
              );
            }

            const marker = cluster.markers[0];
            return (
              <Marker
                key={`marker-${marker.listingId}`}
                coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
                onPress={() => {
                  setClusterItems([]);
                  updateActiveListing(marker.listingId);
                }}
              >
                <RealtyMarker marker={marker} />
              </Marker>
            );
          })}
        </MapView>
        <RealtyClusterCardCarousel
          visible={clusterItems.length > 0}
          items={clusterItems}
          activeIndex={clusterActiveIndex}
          onIndexChange={(nextIndex) => {
            setClusterActiveIndex(nextIndex);
            updateActiveListing(clusterItems[nextIndex]?.listingId ?? null);
          }}
        />
      </View>
    );
  },
);

RealtyMapCanvasInner.displayName = 'RealtyMapCanvas';

export const RealtyMapCanvas = memo(RealtyMapCanvasInner);
