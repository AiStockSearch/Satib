import type { RealtyMapCoordinate } from '@/screens/RealtyMap/RealtyMap.types';
import type { Region } from 'react-native-maps';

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
