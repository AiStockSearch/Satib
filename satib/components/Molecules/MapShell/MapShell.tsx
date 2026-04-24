import { useTheme } from '@shopify/restyle';
import React, { memo, useEffect, useMemo, useRef } from 'react';
import { View, useColorScheme } from 'react-native';
import MapView, { Marker as RnmMarker, type MapPressEvent } from 'react-native-maps';

import { createMapService, mapDebugInfo, resolveMapEngineKind } from '@/core/maps/fabric';
import { uiLogInfo } from '@/core/logger';
import { withRuntimeSafeBlock } from '@/core/runtime';
import type { AppRestyleTheme } from '@/theme';

import { createMapShellStyles } from './MapShell.styles';
import type { MapShellProps } from './types';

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

  const rnmMapRef = useRef<MapView | null>(null);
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
    rnmMapRef.current?.animateToRegion(
      {
        latitude,
        longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      },
      250,
    );
  }, [latitude, longitude]);

  const mapLayer = (
    <View style={styles.mapLayer} testID={`${testID}-engine-unified`}>
      <MapView
        ref={rnmMapRef}
        style={styles.rnmMap}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
        onPress={(event: MapPressEvent) => {
          const pickedLatitude = event.nativeEvent.coordinate.latitude;
          const pickedLongitude = event.nativeEvent.coordinate.longitude;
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
        <RnmMarker coordinate={{ latitude, longitude }} onPress={onMarkerPress}>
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
