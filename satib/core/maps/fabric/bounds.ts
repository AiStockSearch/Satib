import type { BoundingBox } from 'react-native-maps';
import type { VisibleRegion } from 'react-native-yamap';
import type { MapLatLngBounds } from './types';

export function boundingBoxToBounds(box: BoundingBox): MapLatLngBounds {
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

export function visibleRegionToBounds(region: VisibleRegion): MapLatLngBounds {
  const points = [region.bottomLeft, region.bottomRight, region.topLeft, region.topRight];
  const lats = points.map((point) => point.lat);
  const lngs = points.map((point) => point.lon);
  return {
    northEast: { latitude: Math.max(...lats), longitude: Math.max(...lngs) },
    southWest: { latitude: Math.min(...lats), longitude: Math.min(...lngs) },
  };
}

export function isCoordinateInBounds(latitude: number, longitude: number, bounds: MapLatLngBounds): boolean {
  return (
    latitude <= bounds.northEast.latitude &&
    latitude >= bounds.southWest.latitude &&
    longitude <= bounds.northEast.longitude &&
    longitude >= bounds.southWest.longitude
  );
}

export function centerOfBounds(bounds: MapLatLngBounds): { latitude: number; longitude: number } {
  return {
    latitude: (bounds.northEast.latitude + bounds.southWest.latitude) / 2,
    longitude: (bounds.northEast.longitude + bounds.southWest.longitude) / 2,
  };
}
