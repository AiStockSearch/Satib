import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';
import React, { Fragment, memo, useCallback, useEffect, useMemo, useRef } from 'react';
import type { NativeSyntheticEvent } from 'react-native';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker as RnmMarker, PROVIDER_GOOGLE, type MapPressEvent } from 'react-native-maps';
import YaMap, { Animation, Marker as YaMarker, type Point } from 'react-native-yamap';
import {
  MAP_CLUSTER_BUBBLE_ANCHOR,
  MapClusterBubbleMarker,
} from '@/components/Molecules/MapClusterBubbleMarker';
import {
  MAP_PRICE_BUBBLE_MARKER_ANCHOR,
  MapPriceBubbleMarker,
} from '@/components/Molecules/MapPriceBubbleMarker';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';
import { clusterMapListingPinsAdaptive } from '../../utils/clusterMapListingPins';
import { boundingBoxFromReactNativeMaps, boundsFromYandexVisibleRegion } from '../../utils/mapBoundsUtils';
import { categoryFiltersMapPickerMapCanvasStyles as styles } from './CategoryFiltersMapPickerMapCanvas.styles';
import type { CategoryFiltersMapPickerMapCanvasProps } from './CategoryFiltersMapPickerMapCanvas.types';
import {
  CategoryFiltersMapPickerMapEngine,
  type CategoryFiltersMapPickerMapEngineRef,
} from './CategoryFiltersMapPickerMapEngine';
import {
  MAP_PICKER_PICK_POINT_ANCHOR,
  MapPickerPickPointMarker,
} from '../MapPickerPickPointMarker';

type YamapClusterRow =
  | {
      role: 'listing';
      id: string;
      priceLabel: string;
      clusterSize?: number;
      priceSummary?: string;
    }
  | { role: 'pick'; label: string };

/**
 * Оболочка: Яндекс (YaMap) или MapEngine + react-native-maps; кластеры — на стороне JS.
 */
export const CategoryFiltersMapPickerMapCanvas = memo(function CategoryFiltersMapPickerMapCanvas({
  useYandexMap,
  markerLat,
  markerLng,
  markerLabel,
  mapFocusPulse,
  mapMarkerSyncPulse = null,
  vm,
  onPickCoordinate,
  onMyLocationPress,
  onPresetCenterPress,
  mapProviderHint,
  mapInteractionHint,
  zoomAnchor,
  onViewportBoundsCommit,
  listingPins,
  mapChromeBottomInset = 0,
  mapRegionFitPulse = null,
}: CategoryFiltersMapPickerMapCanvasProps) {
  const theme = useTheme<AppRestyleTheme>();
  const mapEngineRef = useRef<CategoryFiltersMapPickerMapEngineRef | null>(null);
  const yandexMapRef = useRef<YaMap | null>(null);
  const handledFocusTokenRef = useRef(0);
  const handledMarkerSyncTokenRef = useRef(0);

  const mapViewProvider = Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined;
  const themed = useMemo(
    () =>
      StyleSheet.create({
        mapControlBtn: {
          backgroundColor: theme.colors.mapPickerChromeSurfaceStrong,
          borderColor: theme.colors.mapPickerChromeBorder,
        },
        mapControlLabel: {
          color: theme.colors.mapPickerTextPrimary,
        },
        presetButton: {
          backgroundColor: theme.colors.mapPickerChromeSurfaceMuted,
        },
        presetButtonLabel: {
          color: theme.colors.mapPickerTextSecondary,
        },
        mapHintLabel: {
          color: theme.colors.mapPickerTextMuted,
        },
      }),
    [theme]
  );

  const pins = listingPins ?? [];
  const clusteredListingPins = useMemo(() => clusterMapListingPinsAdaptive(pins), [pins]);
  const rnmDisplayPins = clusteredListingPins;
  const yandexListingPins = clusteredListingPins;

  const onYandexPointPress = (e: NativeSyntheticEvent<Point>) => {
    onPickCoordinate(e.nativeEvent.lat, e.nativeEvent.lon);
  };

  const onGoogleMapPress = (event: MapPressEvent) => {
    onPickCoordinate(event.nativeEvent.coordinate.latitude, event.nativeEvent.coordinate.longitude);
  };

  const setEngineRef = useCallback((inst: CategoryFiltersMapPickerMapEngineRef | null) => {
    mapEngineRef.current = inst;
  }, []);

  const commitViewport = useCallback(() => {
    const inst = (useYandexMap ? yandexMapRef.current : mapEngineRef.current) as YaMap | MapView | null;
    if (!inst || !onViewportBoundsCommit) return;
    if (useYandexMap) {
      (inst as YaMap).getVisibleRegion((r) => {
        onViewportBoundsCommit(boundsFromYandexVisibleRegion(r));
      });
    } else {
      void (inst as MapView).getMapBoundaries().then((box) => {
        onViewportBoundsCommit(boundingBoxFromReactNativeMaps(box));
      });
    }
  }, [useYandexMap, onViewportBoundsCommit]);

  useEffect(() => {
    if (!mapRegionFitPulse) {
      return;
    }
    const b = mapRegionFitPulse.bounds;
    const ptsYandex = [
      { lat: b.northEast.latitude, lon: b.northEast.longitude },
      { lat: b.southWest.latitude, lon: b.southWest.longitude },
    ];
    let alive = true;
    const t = setTimeout(() => {
      if (!alive) return;
      const inst = (useYandexMap ? yandexMapRef.current : mapEngineRef.current) as YaMap | MapView | null;
      if (!inst) return;
      if (useYandexMap) {
        (inst as YaMap).fitMarkers(ptsYandex);
      } else {
        void (inst as MapView).fitToCoordinates(
          [
            { latitude: ptsYandex[0]?.lat ?? 0, longitude: ptsYandex[0]?.lon ?? 0 },
            { latitude: ptsYandex[1]?.lat ?? 0, longitude: ptsYandex[1]?.lon ?? 0 },
          ],
          {
            edgePadding: { top: 110, right: 20, bottom: mapChromeBottomInset + 72, left: 20 },
            animated: true,
          }
        );
      }
    }, 180);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [mapRegionFitPulse, useYandexMap, mapChromeBottomInset]);

  useEffect(() => {
    if (!mapFocusPulse || mapFocusPulse.token === handledFocusTokenRef.current) {
      return;
    }
    handledFocusTokenRef.current = mapFocusPulse.token;
    const { lat: focusLat, lng: focusLng } = mapFocusPulse;
    const inst = (useYandexMap ? yandexMapRef.current : mapEngineRef.current) as YaMap | MapView | null;
    if (!inst) return;
    if (useYandexMap) {
      (inst as YaMap).setCenter({ lat: focusLat, lon: focusLng }, 14);
    } else {
      (inst as MapView).animateToRegion(
        {
          latitude: focusLat,
          longitude: focusLng,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        },
        280
      );
    }
  }, [mapFocusPulse, useYandexMap]);

  useEffect(() => {
    if (!mapMarkerSyncPulse || mapMarkerSyncPulse.token === handledMarkerSyncTokenRef.current) {
      return;
    }
    handledMarkerSyncTokenRef.current = mapMarkerSyncPulse.token;
    const { lat: syncLat, lng: syncLng } = mapMarkerSyncPulse;
    const inst = (useYandexMap ? yandexMapRef.current : mapEngineRef.current) as YaMap | MapView | null;
    if (!inst) return;
    if (useYandexMap) {
      (inst as YaMap).setCenter({ lat: syncLat, lon: syncLng }, 14);
    } else {
      (inst as MapView).animateToRegion(
        {
          latitude: syncLat,
          longitude: syncLng,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        },
        280
      );
    }
  }, [mapMarkerSyncPulse, useYandexMap]);

  const applyZoom = useCallback(
    (direction: 1 | -1) => {
      const inst = (useYandexMap ? yandexMapRef.current : mapEngineRef.current) as YaMap | MapView | null;
      if (!inst) return;
      const anchorLat = zoomAnchor?.latitude ?? markerLat;
      const anchorLng = zoomAnchor?.longitude ?? markerLng;
      if (useYandexMap) {
        (inst as YaMap).getCameraPosition((pos) => {
          const next = Math.min(19, Math.max(2, pos.zoom + direction));
          (inst as YaMap).setCenter(
            { lat: anchorLat, lon: anchorLng },
            next,
            pos.azimuth,
            pos.tilt,
            280,
            Animation.SMOOTH
          );
        });
      } else {
        void (inst as MapView).getCamera().then((cam) => {
          const baseZoom = cam.zoom ?? 14;
          const nextZoom = Math.min(20, Math.max(3, baseZoom + direction));
          (inst as MapView).animateCamera(
            {
              center: { latitude: anchorLat, longitude: anchorLng },
              heading: cam.heading,
              pitch: cam.pitch,
              zoom: nextZoom,
            },
            { duration: 220 }
          );
        });
      }
    },
    [markerLat, markerLng, useYandexMap, zoomAnchor?.latitude, zoomAnchor?.longitude]
  );

  const renderYandexClusterMarker = useCallback(
    (mark: { point: Point; data: YamapClusterRow }, _index: number) => {
      const pt = mark.point;
      const d = mark.data;
      if (d.role === 'pick') {
        return (
          <YaMarker point={{ lat: pt.lat, lon: pt.lon }} anchor={MAP_PICKER_PICK_POINT_ANCHOR}>
            <MapPickerPickPointMarker accessibilityHint={d.label} />
          </YaMarker>
        );
      }
      const isCluster =
        typeof d.clusterSize === 'number' &&
        d.clusterSize > 1 &&
        typeof d.priceSummary === 'string' &&
        d.priceSummary.trim().length > 0;
      if (isCluster) {
        return (
          <YaMarker point={{ lat: pt.lat, lon: pt.lon }} anchor={MAP_CLUSTER_BUBBLE_ANCHOR}>
            <MapClusterBubbleMarker
              count={d.clusterSize!}
              priceSummary={d.priceSummary!}
              testID={`category-map-picker-cluster-${d.id}`}
            />
          </YaMarker>
        );
      }
      return (
        <YaMarker point={{ lat: pt.lat, lon: pt.lon }} anchor={MAP_PRICE_BUBBLE_MARKER_ANCHOR}>
          <MapPriceBubbleMarker label={d.priceLabel} testID={`category-map-picker-listing-${d.id}`} />
        </YaMarker>
      );
    },
    []
  );

  const mapNode = useYandexMap ? (
    <YaMap
      ref={(r) => {
        yandexMapRef.current = r;
      }}
      testID='category-map-picker-canvas'
      style={styles.map}
      initialRegion={{ lat: markerLat, lon: markerLng, zoom: 14 }}
      onMapPress={onYandexPointPress}
      onCameraPositionChangeEnd={onViewportBoundsCommit ? () => commitViewport() : undefined}
    >
      {yandexListingPins.map((p, i) => (
        <Fragment key={`yamap-listing-${p.id}`}>
          {renderYandexClusterMarker(
            {
              point: { lat: p.latitude, lon: p.longitude },
              data: {
                role: 'listing',
                id: p.id,
                priceLabel: p.priceLabel,
                clusterSize: p.clusterSize,
                priceSummary: p.priceSummary,
              },
            },
            i
          )}
        </Fragment>
      ))}
      <YaMarker point={{ lat: markerLat, lon: markerLng }} anchor={MAP_PICKER_PICK_POINT_ANCHOR}>
        <MapPickerPickPointMarker accessibilityHint={markerLabel} />
      </YaMarker>
    </YaMap>
  ) : (
    <CategoryFiltersMapPickerMapEngine
      ref={setEngineRef}
      mode='react-native-maps'
      testID='category-map-picker-canvas'
      style={styles.map}
      markerLat={markerLat}
      markerLng={markerLng}
      provider={mapViewProvider}
      onMapPress={onGoogleMapPress}
      onMapIdle={onViewportBoundsCommit ? commitViewport : undefined}
    >
      {rnmDisplayPins.map((p) => {
        const isCluster =
          typeof p.clusterSize === 'number' &&
          p.clusterSize > 1 &&
          typeof p.priceSummary === 'string' &&
          p.priceSummary.trim().length > 0;
        return (
          <RnmMarker
            key={`pin-${p.id}`}
            coordinate={{ latitude: p.latitude, longitude: p.longitude }}
            anchor={isCluster ? MAP_CLUSTER_BUBBLE_ANCHOR : MAP_PRICE_BUBBLE_MARKER_ANCHOR}
            tracksViewChanges={false}
          >
            {isCluster ? (
              <MapClusterBubbleMarker
                count={p.clusterSize!}
                priceSummary={p.priceSummary!}
                testID={`category-map-picker-cluster-${p.id}`}
              />
            ) : (
              <MapPriceBubbleMarker label={p.priceLabel} testID={`category-map-picker-listing-${p.id}`} />
            )}
          </RnmMarker>
        );
      })}
      <RnmMarker
        coordinate={{ latitude: markerLat, longitude: markerLng }}
        anchor={MAP_PICKER_PICK_POINT_ANCHOR}
        draggable
        onDragEnd={(e) =>
          onPickCoordinate(e.nativeEvent.coordinate.latitude, e.nativeEvent.coordinate.longitude)
        }
        tracksViewChanges={false}
      >
        <MapPickerPickPointMarker accessibilityHint={markerLabel} />
      </RnmMarker>
    </CategoryFiltersMapPickerMapEngine>
  );

  return (
    <View style={styles.canvas}>
      {mapNode}

      {mapProviderHint || mapInteractionHint ? (
        <View style={styles.mapHint}>
          {mapProviderHint ? (
            <Typography variant='caption' style={[styles.mapHintLabel, themed.mapHintLabel]}>
              {mapProviderHint}
            </Typography>
          ) : null}
          {mapInteractionHint ? (
            <Typography variant='caption' style={[styles.mapHintLabel, themed.mapHintLabel, styles.mapHintLabelSecond]}>
              {mapInteractionHint}
            </Typography>
          ) : null}
        </View>
      ) : null}

      <View
        style={[styles.mapControlsColumn, { bottom: s(8) + mapChromeBottomInset }]}
        pointerEvents='box-none'
      >
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={vm.zoomOutLabel}
          testID='category-map-picker-zoom-out'
          style={[styles.mapControlBtn, themed.mapControlBtn]}
          onPress={() => applyZoom(-1)}
        >
          <Text style={[styles.mapControlLabel, themed.mapControlLabel]}>−</Text>
        </Pressable>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={vm.zoomInLabel}
          testID='category-map-picker-zoom-in'
          style={[styles.mapControlBtn, themed.mapControlBtn]}
          onPress={() => applyZoom(1)}
        >
          <Text style={[styles.mapControlLabel, themed.mapControlLabel]}>+</Text>
        </Pressable>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={vm.myLocationLabel}
          testID='category-map-picker-my-location'
          style={[styles.mapControlBtn, themed.mapControlBtn]}
          onPress={() => void onMyLocationPress()}
        >
          <SymbolView name={'location.north.circle' as any} size={22} tintColor={theme.colors.foregroundRegular} />
        </Pressable>
      </View>

      <Pressable
        testID='category-map-picker-preset'
        style={[styles.presetButton, themed.presetButton, { bottom: s(8) + mapChromeBottomInset }]}
        onPress={onPresetCenterPress}
      >
        <Typography variant='caption' style={[styles.presetButtonLabel, themed.presetButtonLabel]}>
          {vm.pickPointLabel}
        </Typography>
      </Pressable>
    </View>
  );
});
