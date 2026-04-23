import { useTheme } from '@shopify/restyle';
import React, { memo, useEffect, useMemo, useRef } from 'react';
import { Platform, View, useColorScheme } from 'react-native';
import MapView, { Marker as RnmMarker, type MapPressEvent } from 'react-native-maps';

import { buildLeafletOsmMapHtml, isValidLeafletMapCoordinate } from '@/core/maps/leafletOsmHtml';
import { uiLogInfo } from '@/core/logger';
import { withRuntimeSafeBlock } from '@/core/runtime';
import type { AppRestyleTheme } from '@/theme';
import { isRncWebViewNativeAvailable } from '@/utils/isRncWebViewNativeAvailable';

import { createMapShellStyles } from './MapShell.styles';
import type { MapShellEngine, MapShellProps } from './types';

function resolveEngine(engine: MapShellEngine): Exclude<MapShellEngine, 'auto'> {
  if (engine !== 'auto') {
    return engine;
  }
  return Platform.OS === 'android' ? 'osm' : 'rnm';
}

function MapShellInner({
  latitude,
  longitude,
  onPickCoordinate,
  marker,
  onMarkerPress,
  engine = 'auto',
  testID = 'map-shell',
  topOverlay,
  bottomOverlay,
  leftControls,
  rightControls,
  children,
}: MapShellProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createMapShellStyles(theme.colors), [theme.colors]);
  const resolvedEngine = resolveEngine(engine);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const themeName = isDark ? 'dark' : 'light';

  const rnmMapRef = useRef<MapView | null>(null);

  useEffect(() => {
    uiLogInfo('create_listing_step1_map_engine_selected', {
      platform: Platform.OS,
      engine: resolvedEngine,
      theme: themeName,
    });
    if (resolvedEngine === 'osm' && isDark) {
      uiLogInfo('create_listing_step1_map_dark_mode_tiles_applied', {
        platform: Platform.OS,
        engine: resolvedEngine,
        theme: themeName,
      });
    }
  }, [resolvedEngine, themeName, isDark]);

  useEffect(() => {
    if (resolvedEngine !== 'rnm') return;
    rnmMapRef.current?.animateToRegion(
      {
        latitude,
        longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      },
      250,
    );
  }, [resolvedEngine, latitude, longitude]);

  const mapLayer =
    resolvedEngine === 'osm' ? (
      <View style={styles.mapLayer} testID={`${testID}-engine-osm`}>
        {isRncWebViewNativeAvailable() ? (
          (() => {
            // Avoid top-level import: react-native-webview may crash when module unavailable.
            const WebView = require('react-native-webview').WebView as React.ComponentType<{
              testID?: string;
              source: { html: string };
              style?: object;
              originWhitelist?: string[];
              mixedContentMode?: 'always';
              javaScriptEnabled?: boolean;
              domStorageEnabled?: boolean;
              onMessage?: (event: { nativeEvent: { data: string } }) => void;
            }>;

            return (
              <WebView
                testID={`${testID}-osm-webview`}
                style={styles.webViewMap}
                originWhitelist={['*']}
                mixedContentMode='always'
                javaScriptEnabled
                domStorageEnabled
                source={{
                  html: buildLeafletOsmMapHtml({
                    latitude,
                    longitude,
                    darkMode: isDark,
                    interactive: true,
                  }),
                }}
                onMessage={(event) => {
                  try {
                    const payload = JSON.parse(event.nativeEvent.data) as {
                      type?: string;
                      latitude?: number;
                      longitude?: number;
                    };
                    if (
                      payload.type === 'pick' &&
                      typeof payload.latitude === 'number' &&
                      typeof payload.longitude === 'number' &&
                      isValidLeafletMapCoordinate(payload.latitude, payload.longitude)
                    ) {
                      onPickCoordinate(payload.latitude, payload.longitude);
                    }
                  } catch {
                    // Keep map resilient to malformed bridge messages.
                  }
                }}
              />
            );
          })()
        ) : (
          <View testID={`${testID}-osm-fallback`} style={styles.fallback} />
        )}
      </View>
    ) : (
      <View style={styles.mapLayer} testID={`${testID}-engine-rnm`}>
        <MapView
          ref={rnmMapRef}
          style={styles.rnmMap}
          initialRegion={{
            latitude,
            longitude,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
          }}
          onPress={(event: MapPressEvent) =>
            onPickCoordinate(event.nativeEvent.coordinate.latitude, event.nativeEvent.coordinate.longitude)
          }
          testID={`${testID}-rnm`}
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
