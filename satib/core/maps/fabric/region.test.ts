import {
  buildInitialRegionFromLocationKit,
  isValidGeoPoint,
  toGeoPoint,
  toMapLatLng,
} from './region';

describe('region helpers', () => {
  it('validates finite geo points', () => {
    expect(isValidGeoPoint({ lat: 41.3, lng: 69.24 })).toBe(true);
    expect(isValidGeoPoint({ lat: Number.NaN, lng: 69.24 })).toBe(false);
    expect(isValidGeoPoint(null)).toBe(false);
  });

  it('converts geo <-> map coordinates', () => {
    const map = toMapLatLng({ lat: 41.3, lng: 69.24 });
    expect(map).toEqual({ latitude: 41.3, longitude: 69.24 });
    expect(toGeoPoint(map)).toEqual({ lat: 41.3, lng: 69.24 });
  });

  it('uses source priority route -> cache -> myPin -> fallback', () => {
    const fallbackCenter = { lat: 40, lng: 60 };

    const byRoute = buildInitialRegionFromLocationKit({
      routeCoordinate: { lat: 1, lng: 2 },
      cachedLocation: { lat: 3, lng: 4 },
      myPinInitialCoordinate: { lat: 5, lng: 6 },
      fallbackCenter,
    });
    expect(byRoute.latitude).toBe(1);
    expect(byRoute.longitude).toBe(2);

    const byCache = buildInitialRegionFromLocationKit({
      routeCoordinate: null,
      cachedLocation: { lat: 3, lng: 4 },
      myPinInitialCoordinate: { lat: 5, lng: 6 },
      fallbackCenter,
    });
    expect(byCache.latitude).toBe(3);
    expect(byCache.longitude).toBe(4);

    const byMyPin = buildInitialRegionFromLocationKit({
      routeCoordinate: null,
      cachedLocation: null,
      myPinInitialCoordinate: { lat: 5, lng: 6 },
      fallbackCenter,
    });
    expect(byMyPin.latitude).toBe(5);
    expect(byMyPin.longitude).toBe(6);

    const byFallback = buildInitialRegionFromLocationKit({
      routeCoordinate: null,
      cachedLocation: null,
      myPinInitialCoordinate: null,
      fallbackCenter,
      fallbackDelta: { latitudeDelta: 0.2, longitudeDelta: 0.3 },
    });
    expect(byFallback.latitude).toBe(40);
    expect(byFallback.longitude).toBe(60);
    expect(byFallback.latitudeDelta).toBe(0.2);
    expect(byFallback.longitudeDelta).toBe(0.3);
  });
});
