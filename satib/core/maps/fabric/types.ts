export type MapEngineKind = 'yandex' | 'react-native-maps';

export type MapLatLng = {
  latitude: number;
  longitude: number;
};

export type MapLatLngBounds = {
  northEast: MapLatLng;
  southWest: MapLatLng;
};

export type MapEngineCapabilities = {
  supportsNativeCluster: boolean;
  supportsDragMarker: boolean;
  supportsFitBounds: boolean;
};

export interface MapEngineAdapter {
  kind: MapEngineKind;
  capabilities: MapEngineCapabilities;

  setCenter(center: MapLatLng, zoom?: number): void;
  fitBounds(bounds: MapLatLngBounds, options?: { bottomInset?: number; animated?: boolean }): void;
  zoomBy(delta: number, anchor: MapLatLng): void;
  getBounds(): Promise<MapLatLngBounds | null>;
}
