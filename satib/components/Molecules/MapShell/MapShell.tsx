import { useTheme } from '@shopify/restyle';
import React, { memo, useEffect, useMemo, useRef } from 'react';
import { View, useColorScheme } from 'react-native';
import { Marker as YamapMarker, Yamap, type YamapRef } from 'react-native-yamap-plus';

import { createMapService, mapDebugInfo, resolveMapEngineKind } from '@/core/maps/fabric';
import { uiLogInfo } from '@/core/logger';
import { withRuntimeSafeBlock } from '@/core/runtime';
import type { AppRestyleTheme } from '@/theme';

import { createMapShellStyles } from './MapShell.styles';
import type { MapShellProps } from './types';

type MapPressEvent = {
  nativeEvent: {
    coordinate?: { latitude: number; longitude: number };
    point?: { lat: number; lon: number };
  };
};

const MapView = Yamap as unknown as React.ComponentType<any>;
const RnmMarker = YamapMarker as unknown as React.ComponentType<any>;

function MapShellInner({
  latitude,
  longitude,
  onPickCoordinate,
  marker,
  onMarkerPress,
  testID = 'map-shell',
  topOverlay,
  bottomOverlay,
  leftControls,
  rightControls,
  children,
}: MapShellProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createMapShellStyles(theme.colors), [theme.colors]);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const themeName = isDark ? 'dark' : 'light';
  const resolvedEngineKind = resolveMapEngineKind({ requestedSource: 'webview' });

  const rnmMapRef = useRef<YamapRef | null>(null);
  const mapServiceRef = useRef(createMapService({
    debugScreen: 'CreateListingStep1',
    debugEngineKind: resolvedEngineKind,
  }));
  const mapService = mapServiceRef.current;

  useEffect(() => {
    uiLogInfo('create_listing_step1_map_engine_selected', {
      engine: resolvedEngineKind,
      theme: themeName,
    });
    if (isDark) {
      uiLogInfo('create_listing_step1_map_dark_mode_tiles_applied', {
        engine: resolvedEngineKind,
        theme: themeName,
      });
    }
  }, [resolvedEngineKind, themeName, isDark]);

  useEffect(() => {
    rnmMapRef.current?.setCenter?.({ lat: latitude, lon: longitude }, 14);
  }, [latitude, longitude]);

  const mapLayer = (
    <View style={styles.mapLayer} testID={`${testID}-engine-unified`}>
      <MapView
        ref={rnmMapRef}
        style={styles.rnmMap}
        initialRegion={{
          lat: latitude,
          lon: longitude,
          zoom: 14,
        }}
        onMapPress={(event: MapPressEvent) => {
          const fallbackPoint = event.nativeEvent.point;
          const fallbackCoordinate = event.nativeEvent.coordinate;
          const pickedLatitude = fallbackCoordinate?.latitude ?? fallbackPoint?.lat;
          const pickedLongitude = fallbackCoordinate?.longitude ?? fallbackPoint?.lon;
          if (typeof pickedLatitude !== 'number' || typeof pickedLongitude !== 'number') {
            return;
          }
          mapDebugInfo('marker.pressed', {
            screen: 'CreateListingStep1',
            engineKind: resolvedEngineKind,
            markerKind: 'picker',
            reason: 'map_press_pick_coordinate',
          });
          mapService.dispatchPinEvent({
            type: 'SEARCH_BY_COORDINATE',
            latitude: pickedLatitude,
            longitude: pickedLongitude,
          });
          onPickCoordinate(pickedLatitude, pickedLongitude);
        }}
        testID={`${testID}-map`}
      >
        <RnmMarker point={{ lat: latitude, lon: longitude }} onPress={onMarkerPress}>
          {marker ?? <View />}
        </RnmMarker>
      </MapView>
    </View>
  );

  return (
    <View testID={testID} style={styles.root}>
      {mapLayer}
      {topOverlay ? (
        <View testID={`${testID}-slot-top`} style={styles.slotTop}>
          {topOverlay}
        </View>
      ) : null}
      {bottomOverlay ? (
        <View testID={`${testID}-slot-bottom`} style={styles.slotBottom}>
          {bottomOverlay}
        </View>
      ) : null}
      {leftControls ? (
        <View testID={`${testID}-slot-left`} style={styles.slotLeft}>
          {leftControls}
        </View>
      ) : null}
      {rightControls ? (
        <View testID={`${testID}-slot-right`} style={styles.slotRight}>
          {rightControls}
        </View>
      ) : null}
      {children}
    </View>
  );
}

const SafeMapShellInner = withRuntimeSafeBlock(MapShellInner, {
  blockName: 'create-listing-step1-map-shell',
  fallbackText: 'Карта временно недоступна. Используйте поиск адреса.',
});

export const MapShell = memo(SafeMapShellInner);
