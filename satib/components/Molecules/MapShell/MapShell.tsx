import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { Platform, View, useColorScheme } from 'react-native';
import MapView, { Marker as RnmMarker, type MapPressEvent } from 'react-native-maps';

import { uiLogInfo } from '@/core/logger';
import { withRuntimeSafeBlock } from '@/core/runtime';
import type { AppRestyleTheme } from '@/theme';
import { isRncWebViewNativeAvailable } from '@/utils/isRncWebViewNativeAvailable';

import { createMapShellStyles } from './MapShell.styles';
import type { MapShellEngine, MapShellProps } from './types';

const OSM_LIGHT_TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const OSM_DARK_TILES = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png';

function buildOsmHtml(lat: number, lon: number, darkMode: boolean) {
  const tiles = darkMode ? OSM_DARK_TILES : OSM_LIGHT_TILES;

  return `
<!doctype html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
    <style>
      html, body, #map { margin: 0; padding: 0; width: 100%; height: 100%; background: ${darkMode ? '#111' : '#fff'}; }
      .leaflet-control-container { display: none; }
    </style>
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  </head>
  <body>
    <div id="map"></div>
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <script>
      const map = L.map('map', { zoomControl: false }).setView([${lat}, ${lon}], 14);
      L.tileLayer('${tiles}', { maxZoom: 20, subdomains: 'abc' }).addTo(map);
      const marker = L.marker([${lat}, ${lon}]).addTo(map);

      function emit(lat, lng) {
        window.ReactNativeWebView?.postMessage(JSON.stringify({ type: 'pick', latitude: lat, longitude: lng }));
      }

      map.on('click', function(e) {
        marker.setLatLng(e.latlng);
        emit(e.latlng.lat, e.latlng.lng);
      });
    </script>
  </body>
</html>`;
}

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
                source={{ html: buildOsmHtml(latitude, longitude, isDark) }}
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
                      typeof payload.longitude === 'number'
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
