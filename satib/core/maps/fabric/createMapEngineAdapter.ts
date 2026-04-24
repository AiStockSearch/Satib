import { boundingBoxToBounds } from './bounds';
import type { MapEngineAdapter, MapEngineKind, MapLatLng, MapLatLngBounds } from './types';

type MapCameraLike = {
  zoom?: number;
  heading?: number;
  pitch?: number;
};

type MapViewLike = {
  animateToRegion: (
    region: {
      latitude: number;
      longitude: number;
      latitudeDelta: number;
      longitudeDelta: number;
    },
    durationMs?: number
  ) => void;
  fitToCoordinates: (
    coordinates: Array<{ latitude: number; longitude: number }>,
    options: {
      edgePadding: { top: number; right: number; bottom: number; left: number };
      animated: boolean;
    }
  ) => Promise<void> | void;
  getCamera: () => Promise<MapCameraLike>;
  animateCamera: (
    camera: {
      center: { latitude: number; longitude: number };
      heading?: number;
      pitch?: number;
      zoom?: number;
    },
    options?: { duration?: number }
  ) => void;
  getMapBoundaries: () => Promise<{
    northEast: { latitude: number; longitude: number };
    southWest: { latitude: number; longitude: number };
  }>;
};

type CreateMapEngineAdapterParams = {
  kind: MapEngineKind;
  getReactNativeMap?: () => MapViewLike | null;
  getYamapMap?: () => YandexMapViewLike | null;
};

const RNM_DEFAULT_ZOOM = 14;

type YandexMapViewLike = {
  setCenter?: (center: { lat: number; lon: number }, zoom?: number) => void;
  fitAllMarkers?: (...args: any[]) => void;
  fitMarkers?: (...args: any[]) => void;
  getVisibleRegion?:
    | ((callback: (region: { topLeft?: { lat: number; lon: number }; bottomRight?: { lat: number; lon: number } } | null) => void) => void)
    | (() => Promise<{ topLeft?: { lat: number; lon: number }; bottomRight?: { lat: number; lon: number } } | null>);
};

function toYamapPoint(center: MapLatLng): { lat: number; lon: number } {
  return {
    lat: center.latitude,
    lon: center.longitude,
  };
}

export function resolveMapEngineKind(_params: {
  requestedSource: 'webview';
}): MapEngineKind {
  return 'react-native-yamap-plus';
}

export function createMapEngineAdapter(params: CreateMapEngineAdapterParams): MapEngineAdapter {
  const isYamap = params.kind === 'react-native-yamap-plus';

  return {
    kind: params.kind,
    capabilities: {
      supportsNativeCluster: isYamap,
      supportsDragMarker: !isYamap,
      supportsFitBounds: true,
    },
    setCenter(center: MapLatLng, zoom = RNM_DEFAULT_ZOOM) {
      if (isYamap) {
        const map = params.getYamapMap?.();
        map?.setCenter?.(toYamapPoint(center), zoom);
        return;
      }
      const map = params.getReactNativeMap?.();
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
      if (isYamap) {
        const map = params.getYamapMap?.();
        map?.fitMarkers?.([
          { lat: bounds.northEast.latitude, lon: bounds.northEast.longitude },
          { lat: bounds.southWest.latitude, lon: bounds.southWest.longitude },
        ], undefined, options?.animated === false ? 0 : undefined);
        return;
      }
      const map = params.getReactNativeMap?.();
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
      if (isYamap) {
        const map = params.getYamapMap?.();
        if (!map?.setCenter) {
          return;
        }
        const targetZoom = Math.min(20, Math.max(3, RNM_DEFAULT_ZOOM + delta));
        map.setCenter(toYamapPoint(anchor), targetZoom);
        return;
      }
      const map = params.getReactNativeMap?.();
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
      if (isYamap) {
        const map = params.getYamapMap?.();
        if (!map?.getVisibleRegion) {
          return null;
        }
        const getVisibleRegion = map.getVisibleRegion;
        const region =
          getVisibleRegion.length > 0
            ? await new Promise<{ topLeft?: { lat: number; lon: number }; bottomRight?: { lat: number; lon: number } } | null>(
                (resolve) => {
                  (getVisibleRegion as (callback: (region: { topLeft?: { lat: number; lon: number }; bottomRight?: { lat: number; lon: number } } | null) => void) => void)(resolve);
                }
              )
            : await (getVisibleRegion as () => Promise<{ topLeft?: { lat: number; lon: number }; bottomRight?: { lat: number; lon: number } } | null>)();
        const topLeft = region?.topLeft;
        const bottomRight = region?.bottomRight;
        if (!topLeft || !bottomRight) {
          return null;
        }
        return {
          northEast: { latitude: topLeft.lat, longitude: bottomRight.lon },
          southWest: { latitude: bottomRight.lat, longitude: topLeft.lon },
        };
      }
      const map = params.getReactNativeMap?.();
      if (!map) {
        return null;
      }
      const box = await map.getMapBoundaries();
      return boundingBoxToBounds(box);
    },
  };
}
