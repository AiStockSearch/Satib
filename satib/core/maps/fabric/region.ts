import type { CachedLocation } from '@/core/location-kit/cache/locationCacheStore';
import type { GeoPoint } from '@/core/location-kit/types';
import type { MapGeoPoint, MapLatLng, MapRegion } from './types';

type BuildInitialRegionFromLocationKitParams = {
  routeCoordinate?: MapGeoPoint | null;
  cachedLocation?: Pick<CachedLocation, 'lat' | 'lng'> | null;
  myPinInitialCoordinate?: MapGeoPoint | null;
  fallbackCenter: MapGeoPoint;
  fallbackDelta?: {
    latitudeDelta: number;
    longitudeDelta: number;
  };
};

const DEFAULT_DELTA = {
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
} as const;

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export function isValidGeoPoint(value: Partial<GeoPoint> | null | undefined): value is GeoPoint {
  if (!value) {
    return false;
  }
  return isFiniteNumber(value.lat) && isFiniteNumber(value.lng);
}

export function toMapLatLng(point: MapGeoPoint): MapLatLng {
  return {
    latitude: point.lat,
    longitude: point.lng,
  };
}

export function toGeoPoint(point: MapLatLng): MapGeoPoint {
  return {
    lat: point.latitude,
    lng: point.longitude,
  };
}

export function buildInitialRegionFromLocationKit(
  params: BuildInitialRegionFromLocationKitParams
): MapRegion {
  const resolvedCenter =
    (isValidGeoPoint(params.routeCoordinate) && params.routeCoordinate) ||
    (isValidGeoPoint(params.cachedLocation) && params.cachedLocation) ||
    (isValidGeoPoint(params.myPinInitialCoordinate) && params.myPinInitialCoordinate) ||
    params.fallbackCenter;

  return {
    latitude: resolvedCenter.lat,
    longitude: resolvedCenter.lng,
    latitudeDelta: params.fallbackDelta?.latitudeDelta ?? DEFAULT_DELTA.latitudeDelta,
    longitudeDelta: params.fallbackDelta?.longitudeDelta ?? DEFAULT_DELTA.longitudeDelta,
  };
}
