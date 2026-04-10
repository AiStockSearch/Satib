import {
  MAP_CLUSTER_BUBBLE_ANCHOR,
  MapClusterBubbleMarker,
} from '@/components/Molecules/MapClusterBubbleMarker';
import {
  MAP_PRICE_BUBBLE_MARKER_ANCHOR,
  MapPriceBubbleMarker,
} from '@/components/Molecules/MapPriceBubbleMarker';
import { Typography } from '@/components/Typography';
import { clusterListingPinsAdaptive, createMapEngineAdapter } from '@/core/maps/fabric';
import { SymbolView } from 'expo-symbols';
import type { AppRestyleTheme } from '@/theme';
import { useTheme } from '@shopify/restyle';
import React, { Fragment, memo, useCallback, useEffect, useMemo, useRef } from 'react';
import type { NativeSyntheticEvent } from 'react-native';
import { Dimensions, Platform, StyleSheet, TextInput, View } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';
import MapView, { PROVIDER_GOOGLE, Marker as RnmMarker, type MapPressEvent } from 'react-native-maps';
import YaMap, { Marker as YaMarker, type Point } from 'react-native-yamap';
import {
  MAP_PICKER_PICK_POINT_ANCHOR,
  MapPickerPickPointMarker,
} from '../MapPickerPickPointMarker';
import { s } from '@/utils/scale';
import { categoryFiltersMapPickerMapCanvasStyles as styles } from './CategoryFiltersMapPickerMapCanvas.styles';
import type { CategoryFiltersMapPickerMapCanvasProps } from './CategoryFiltersMapPickerMapCanvas.types';
import {
  CategoryFiltersMapPickerMapEngine,
  type CategoryFiltersMapPickerMapEngineRef,
} from './CategoryFiltersMapPickerMapEngine';
import { CategoryFiltersMapPickerMarkerCard } from '@/components/Molecules/CategoryFiltersMapPickerMarkerCard';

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
  vm,
  mapFocusPulse,
  mapMarkerSyncPulse = null,
  onPickCoordinate,
  onViewportBoundsCommit,
  focusedListingPinId = null,
  onSelectListingPin,
  listingPins,
  markerCardStack,
  onMarkerCardIndexChange,
  mapChromeBottomInset = 0,
  mapRegionFitPulse = null,
  topBarInputValue,
  topBarInputPlaceholder,
  topBarInputEditable,
  topBarSearchStage,
  topBarBackAccessibilityLabel,
  topBarFilterAccessibilityLabel,
  onTopBarChangeQuery,
  onTopBarSubmitQuery,
  onTopBarPressBack,
  onTopBarPressFilter,
}: CategoryFiltersMapPickerMapCanvasProps) {
  const theme = useTheme<AppRestyleTheme>();
  const mapEngineRef = useRef<CategoryFiltersMapPickerMapEngineRef | null>(null);
  const yandexMapRef = useRef<YaMap | null>(null);
  const handledFocusTokenRef = useRef(0);
  const handledMarkerSyncTokenRef = useRef(0);
  const manualZoomRef = useRef(14);
  const mapEngineAdapter = useMemo(
    () =>
      createMapEngineAdapter({
        kind: useYandexMap ? 'yandex' : 'react-native-maps',
        getYandexMap: () => yandexMapRef.current,
        getReactNativeMap: () => mapEngineRef.current as MapView | null,
      }),
    [useYandexMap]
  );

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
        topBarBackBtn: {
          backgroundColor: theme.colors.mapPickerChromeSurfaceStrong,
          borderColor: theme.colors.mapPickerChromeBorder,
        },
        topBarSearchWrap: {
          backgroundColor: theme.colors.mapPickerChromeSurfaceStrong,
          borderColor: theme.colors.mapPickerChromeBorder,
        },
        topBarInput: {
          color: theme.colors.mapPickerTextPrimary,
        },
        topBarFilterBtn: {
          backgroundColor: theme.colors.mapPickerChromeSurfaceStrong,
          borderColor: theme.colors.mapPickerChromeBorder,
        },
      }),
    [theme]
  );

  const screenWidth = Dimensions.get('window').width;
  const pins = listingPins ?? [];
  const clusteredListingPins = useMemo(() => clusterListingPinsAdaptive(pins), [pins]);
  const rnmDisplayPins = clusteredListingPins;
  const yandexListingPins = clusteredListingPins;
  const formattedMarkerLocationLabel = useMemo(() => {
    const trimmed = markerLabel.trim();
    if (!trimmed) {
      return vm.pickPointLabel;
    }
    const coordinateText = trimmed.replace(/^Точка:\s*/i, '').trim();
    const isCoordinatePair = /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/.test(coordinateText);
    if (isCoordinatePair) {
      return `Местоположение: ${coordinateText}`;
    }
    return trimmed;
  }, [markerLabel, vm.pickPointLabel]);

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
    if (!onViewportBoundsCommit) return;
    void mapEngineAdapter.getBounds().then((bounds) => {
      if (bounds) {
        onViewportBoundsCommit(bounds);
      }
    });
  }, [mapEngineAdapter, onViewportBoundsCommit]);

  useEffect(() => {
    if (!mapRegionFitPulse) {
      return;
    }
    const b = mapRegionFitPulse.bounds;
    let alive = true;
    const t = setTimeout(() => {
      if (!alive) return;
      mapEngineAdapter.fitBounds(b, { bottomInset: mapChromeBottomInset, animated: true });
    }, 180);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [mapEngineAdapter, mapRegionFitPulse, mapChromeBottomInset]);

  useEffect(() => {
    if (!mapFocusPulse || mapFocusPulse.token === handledFocusTokenRef.current) {
      return;
    }
    handledFocusTokenRef.current = mapFocusPulse.token;
    // const { lat: focusLat, lng: focusLng } = mapFocusPulse;
    // mapEngineAdapter.setCenter({ latitude: focusLat, longitude: focusLng }, 14);
  }, [mapEngineAdapter, mapFocusPulse]);

  useEffect(() => {
    if (!mapMarkerSyncPulse || mapMarkerSyncPulse.token === handledMarkerSyncTokenRef.current) {
      return;
    }
    handledMarkerSyncTokenRef.current = mapMarkerSyncPulse.token;
    // const { lat: syncLat, lng: syncLng } = mapMarkerSyncPulse;
    // mapEngineAdapter.setCenter({ latitude: syncLat, longitude: syncLng }, 14);
  }, [mapEngineAdapter, mapMarkerSyncPulse]);

  useEffect(() => {
    if (!focusedListingPinId) return;
    // const focused = clusteredListingPins.find((pin) => pin.id === focusedListingPinId);
    // if (!focused) return;
    // mapEngineAdapter.setCenter({ latitude: focused.latitude, longitude: focused.longitude }, 15);
  }, [clusteredListingPins, focusedListingPinId, mapEngineAdapter]);

  const resolveZoomAnchor = useCallback(() => {
    if (focusedListingPinId) {
      const focused = clusteredListingPins.find((pin) => pin.id === focusedListingPinId);
      if (focused) {
        return { latitude: focused.latitude, longitude: focused.longitude };
      }
    }
    return { latitude: markerLat, longitude: markerLng };
  }, [clusteredListingPins, focusedListingPinId, markerLat, markerLng]);

  const handleZoomInPress = useCallback(() => {
    const anchor = resolveZoomAnchor();
    const nextZoom = Math.min(32, manualZoomRef.current + 1);
    manualZoomRef.current = nextZoom;
    mapEngineAdapter.setCenter(anchor, nextZoom);
  }, [mapEngineAdapter, resolveZoomAnchor]);

  const handleZoomOutPress = useCallback(() => {
    const anchor = resolveZoomAnchor();
    const nextZoom = Math.max(2, manualZoomRef.current - 1);
    manualZoomRef.current = nextZoom;
    mapEngineAdapter.setCenter(anchor, nextZoom);
  }, [mapEngineAdapter, resolveZoomAnchor]);

  const handleCenterOnPinPress = useCallback(() => {
    mapEngineAdapter.setCenter({ latitude: markerLat, longitude: markerLng }, 15);
  }, [mapEngineAdapter, markerLat, markerLng]);

  const cardWidth = Math.max(screenWidth - s(16), s(280));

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
        <YaMarker
          point={{ lat: pt.lat, lon: pt.lon }}
          anchor={MAP_PRICE_BUBBLE_MARKER_ANCHOR}
          onPress={() => onSelectListingPin?.(d.id)}
        >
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
            onPress={() => onSelectListingPin?.(p.id)}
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
        <MapPickerPickPointMarker accessibilityHint={formattedMarkerLocationLabel} />
      </RnmMarker>
    </CategoryFiltersMapPickerMapEngine>
  );

  return (
    <View style={styles.canvas}>
      {mapNode}

      <View style={styles.topBarWrap}>
        <Pressable
          testID='category-map-picker-top-back'
          accessibilityRole='button'
          accessibilityLabel={topBarBackAccessibilityLabel}
          style={[styles.topBarBackBtn, themed.topBarBackBtn]}
          onPress={onTopBarPressBack}
        >
          <SymbolView
            name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
            size={18}
            tintColor={theme.colors.mapPickerAccentPrimary}
          />
        </Pressable>
        <View style={[styles.topBarSearchWrap, themed.topBarSearchWrap]}>
          <TextInput
            testID='category-map-picker-top-input'
            value={topBarInputValue}
            editable={topBarInputEditable}
            accessibilityHint={`map-search-stage:${topBarSearchStage}`}
            onChangeText={onTopBarChangeQuery}
            onSubmitEditing={onTopBarSubmitQuery}
            placeholder={topBarInputPlaceholder}
            placeholderTextColor={theme.colors.mapPickerTextMuted}
            returnKeyType='search'
            style={[styles.topBarInput, themed.topBarInput]}
          />
        </View>
        <Pressable
          testID='category-map-picker-top-filter'
          accessibilityRole='button'
          accessibilityLabel={topBarFilterAccessibilityLabel}
          style={[styles.topBarFilterBtn, themed.topBarFilterBtn]}
          onPress={onTopBarPressFilter}
        >
          <SymbolView
            name={{ ios: 'line.3.horizontal.decrease', android: 'tune', web: 'tune' }}
            size={18}
            tintColor={theme.colors.mapPickerTextSecondary}
          />
        </Pressable>
      </View>
      <View style={styles.mapControlsColumn}>
        <Pressable
          testID='category-map-picker-control-zoom-in'
          accessibilityRole='button'
          accessibilityLabel={vm.zoomInLabel}
          onPress={handleZoomInPress}
          style={[styles.mapControlBtn, themed.mapControlBtn]}
        >
          <Typography variant='heading2' style={[styles.mapControlLabel, themed.mapControlLabel]}>
            +
          </Typography>
        </Pressable>
        <Pressable
          testID='category-map-picker-control-zoom-out'
          accessibilityRole='button'
          accessibilityLabel={vm.zoomOutLabel}
          onPress={handleZoomOutPress}
          style={[styles.mapControlBtn, themed.mapControlBtn]}
        >
          <Typography variant='heading2' style={[styles.mapControlLabel, themed.mapControlLabel]}>
            -
          </Typography>
        </Pressable>
        <Pressable
          testID='category-map-picker-control-center-pin'
          accessibilityRole='button'
          accessibilityLabel={vm.myLocationLabel}
          onPress={handleCenterOnPinPress}
          style={[styles.mapControlBtn, themed.mapControlBtn]}
        >
          <MapPickerPickPointMarker accessibilityHint={vm.pickPointLabel} />
        </Pressable>
      </View>
      <CategoryFiltersMapPickerMarkerCard
        markerCardStack={markerCardStack}
        cardWidth={cardWidth}
        emptyMediaLabel={vm.mapCardNoPhotoLabel}
        onMarkerCardIndexChange={onMarkerCardIndexChange}
      />
    </View>
  );
});
