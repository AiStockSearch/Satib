import type MapView from 'react-native-maps';
import YaMap, { Animation } from 'react-native-yamap';
import { boundingBoxToBounds, visibleRegionToBounds } from './bounds';
import type { MapEngineAdapter, MapEngineKind, MapLatLng, MapLatLngBounds } from './types';

type CreateMapEngineAdapterParams = {
  kind: MapEngineKind;
  getYandexMap: () => YaMap | null;
  getReactNativeMap: () => MapView | null;
};

const YANDEX_DEFAULT_ZOOM = 14;
const RNM_DEFAULT_ZOOM = 14;

export function resolveMapEngineKind(params: {
  requestedSource: 'yandex' | 'webview';
  yandexApiKeyTrimmed: string;
}): MapEngineKind {
  if (params.requestedSource === 'webview') {
    return 'react-native-maps';
  }
  return params.yandexApiKeyTrimmed.trim().length > 0 ? 'yandex' : 'react-native-maps';
}

export function createMapEngineAdapter(params: CreateMapEngineAdapterParams): MapEngineAdapter {
  if (params.kind === 'yandex') {
    return {
      kind: 'yandex',
      capabilities: {
        supportsNativeCluster: false,
        supportsDragMarker: false,
        supportsFitBounds: true,
      },
      setCenter(center: MapLatLng, zoom = YANDEX_DEFAULT_ZOOM) {
        const map = params.getYandexMap();
        if (!map) return;
        map.setCenter({ lat: center.latitude, lon: center.longitude }, zoom);
      },
      fitBounds(bounds: MapLatLngBounds) {
        const map = params.getYandexMap();
        if (!map) return;
        map.fitMarkers([
          { lat: bounds.northEast.latitude, lon: bounds.northEast.longitude },
          { lat: bounds.southWest.latitude, lon: bounds.southWest.longitude },
        ]);
      },
      zoomBy(delta: number, anchor: MapLatLng) {
        const map = params.getYandexMap();
        if (!map) return;
        map.getCameraPosition((position) => {
          const nextZoom = Math.min(19, Math.max(2, position.zoom + delta));
          map.setCenter(
            { lat: anchor.latitude, lon: anchor.longitude },
            nextZoom,
            position.azimuth,
            position.tilt,
            280,
            Animation.SMOOTH
          );
        });
      },
      async getBounds() {
        const map = params.getYandexMap();
        if (!map) {
          return null;
        }
        return await new Promise((resolve) => {
          map.getVisibleRegion((region) => {
            resolve(visibleRegionToBounds(region));
          });
        });
      },
    };
  }

  return {
    kind: 'react-native-maps',
    capabilities: {
      supportsNativeCluster: false,
      supportsDragMarker: true,
      supportsFitBounds: true,
    },
    setCenter(center: MapLatLng, zoom = RNM_DEFAULT_ZOOM) {
      const map = params.getReactNativeMap();
      if (!map) return;
      const latitudeDelta = 0.02 / Math.max(1, zoom / RNM_DEFAULT_ZOOM);
      const longitudeDelta = 0.02 / Math.max(1, zoom / RNM_DEFAULT_ZOOM);
      map.animateToRegion(
        {
          latitude: center.latitude,
          longitude: center.longitude,
          latitudeDelta,
          longitudeDelta,
        },
        280
      );
    },
    fitBounds(bounds: MapLatLngBounds, options) {
      const map = params.getReactNativeMap();
      if (!map) return;
      void map.fitToCoordinates(
        [
          { latitude: bounds.northEast.latitude, longitude: bounds.northEast.longitude },
          { latitude: bounds.southWest.latitude, longitude: bounds.southWest.longitude },
        ],
        {
          edgePadding: {
            top: 110,
            right: 20,
            bottom: (options?.bottomInset ?? 0) + 72,
            left: 20,
          },
          animated: options?.animated ?? true,
        }
      );
    },
    zoomBy(delta: number, anchor: MapLatLng) {
      const map = params.getReactNativeMap();
      if (!map) return;
      void map.getCamera().then((camera) => {
        const baseZoom = camera.zoom ?? RNM_DEFAULT_ZOOM;
        const nextZoom = Math.min(20, Math.max(3, baseZoom + delta));
        map.animateCamera(
          {
            center: {
              latitude: anchor.latitude,
              longitude: anchor.longitude,
            },
            heading: camera.heading,
            pitch: camera.pitch,
            zoom: nextZoom,
          },
          { duration: 220 }
        );
      });
    },
    async getBounds() {
      const map = params.getReactNativeMap();
      if (!map) {
        return null;
      }
      const box = await map.getMapBoundaries();
      return boundingBoxToBounds(box);
    },
  };
}
