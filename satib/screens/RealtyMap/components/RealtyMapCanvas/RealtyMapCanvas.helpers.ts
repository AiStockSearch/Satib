import type { RealtyMapCoordinate } from '@/screens/RealtyMap/RealtyMap.types';
import type { Region } from 'react-native-maps';

export type ClusterPressMarkerPoint = {
  coordinate?: RealtyMapCoordinate;
  geometry?: { coordinates?: [number, number] };
  props?: { coordinate?: RealtyMapCoordinate };
};

export function buildRegionFromCoordinate(region: Region, coordinate: RealtyMapCoordinate): Region {
  return {
    latitude: coordinate.latitude,
    longitude: coordinate.longitude,
    latitudeDelta: region.latitudeDelta,
    longitudeDelta: region.longitudeDelta,
  };
}

export function extractClusterCoordinates(points: ClusterPressMarkerPoint[]): RealtyMapCoordinate[] {
  return points
    .map((point) => {
      if (point.coordinate) {
        return point.coordinate;
      }
      const propsCoordinate = point.props?.coordinate;
      if (propsCoordinate) {
        return propsCoordinate;
      }
      const geometryCoordinates = point.geometry?.coordinates;
      if (!geometryCoordinates || geometryCoordinates.length < 2) {
        return null;
      }

      return {
        latitude: geometryCoordinates[1],
        longitude: geometryCoordinates[0],
      };
    })
    .filter((point): point is RealtyMapCoordinate => point != null);
}

export function isGesturePressBlocked(params: { isPanGesture: boolean; skipMapPress: boolean }): boolean {
  return params.isPanGesture || params.skipMapPress;
}
