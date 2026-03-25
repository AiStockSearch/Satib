import type { BoundingBox } from 'react-native-maps';
import type { VisibleRegion } from 'react-native-yamap';

export type MapLatLngBounds = {
  northEast: { latitude: number; longitude: number };
  southWest: { latitude: number; longitude: number };
};

export function boundingBoxFromReactNativeMaps(box: BoundingBox): MapLatLngBounds {
  return {
    northEast: {
      latitude: box.northEast.latitude,
      longitude: box.northEast.longitude,
    },
    southWest: {
      latitude: box.southWest.latitude,
      longitude: box.southWest.longitude,
    },
  };
}

/** Углы видимой области Яндекс.Карт → прямоугольный bbox в lat/lng. */
export function boundsFromYandexVisibleRegion(region: VisibleRegion): MapLatLngBounds {
  const pts = [region.bottomLeft, region.bottomRight, region.topLeft, region.topRight];
  const lats = pts.map((p) => p.lat);
  const lons = pts.map((p) => p.lon);
  return {
    northEast: { latitude: Math.max(...lats), longitude: Math.max(...lons) },
    southWest: { latitude: Math.min(...lats), longitude: Math.min(...lons) },
  };
}

export function isCoordinateInBounds(latitude: number, longitude: number, b: MapLatLngBounds): boolean {
  return (
    latitude <= b.northEast.latitude &&
    latitude >= b.southWest.latitude &&
    longitude <= b.northEast.longitude &&
    longitude >= b.southWest.longitude
  );
}

export function centerOfLatLngBounds(b: MapLatLngBounds): { latitude: number; longitude: number } {
  return {
    latitude: (b.northEast.latitude + b.southWest.latitude) / 2,
    longitude: (b.northEast.longitude + b.southWest.longitude) / 2,
  };
}
