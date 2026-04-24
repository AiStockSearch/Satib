import type { RealtyMapCoordinate } from '@/screens/RealtyMap/RealtyMap.types';

type Region = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

export function buildRegionFromCoordinate(region: Region, coordinate: RealtyMapCoordinate): Region {
  return {
    latitude: coordinate.latitude,
    longitude: coordinate.longitude,
    latitudeDelta: region.latitudeDelta,
    longitudeDelta: region.longitudeDelta,
  };
}

export function isGesturePressBlocked(params: { isPanGesture: boolean; skipMapPress: boolean }): boolean {
  return params.isPanGesture || params.skipMapPress;
}
