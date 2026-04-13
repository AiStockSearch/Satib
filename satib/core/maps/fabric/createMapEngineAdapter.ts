import type MapView from 'react-native-maps';
import { boundingBoxToBounds } from './bounds';
import type { MapEngineAdapter, MapEngineKind, MapLatLng, MapLatLngBounds } from './types';

type CreateMapEngineAdapterParams = {
  kind: MapEngineKind;
  getReactNativeMap: () => MapView | null;
};

const RNM_DEFAULT_ZOOM = 14;

export function resolveMapEngineKind(_params: {
  requestedSource: 'webview';
}): MapEngineKind {
  return 'react-native-maps';
}

export function createMapEngineAdapter(params: CreateMapEngineAdapterParams): MapEngineAdapter {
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
