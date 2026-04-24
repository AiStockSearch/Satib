import type { MapLatLngBounds } from './types';

type BoundingBox = {
  northEast: { latitude: number; longitude: number };
  southWest: { latitude: number; longitude: number };
};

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
