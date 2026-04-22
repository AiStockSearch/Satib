import {
  FORWARD_QUERY_POINTERS_STORAGE_KEY,
  LOCATION_HISTORY_TTL_MS,
  forwardQueryPointersStorage,
  locationHistoryCacheStore,
} from '../cache/locationCacheSingleton';
import type { OsmForwardGeocodeHit } from './osmForward';

function normalizeQuery(query: string): string {
  return query.trim().replace(/\s+/g, ' ').toLowerCase();
}

function readQueryMap(): Record<string, { key: string; createdAtMs: number }> {
  return (
    forwardQueryPointersStorage.getJson<Record<string, { key: string; createdAtMs: number }>>(
      FORWARD_QUERY_POINTERS_STORAGE_KEY,
    ) ?? {}
  );
}

function writeQueryMap(value: Record<string, { key: string; createdAtMs: number }>): void {
  forwardQueryPointersStorage.setJson(FORWARD_QUERY_POINTERS_STORAGE_KEY, value);
}

export function getForwardHistory(query: string, nowMs: number): OsmForwardGeocodeHit | null {
  const key = normalizeQuery(query);
  if (!key) return null;
  const queryMap = readQueryMap();
  const pointer = queryMap[key];
  if (!pointer) return null;
  if (nowMs - pointer.createdAtMs > LOCATION_HISTORY_TTL_MS) {
    delete queryMap[key];
    writeQueryMap(queryMap);
    return null;
  }
  const cached = locationHistoryCacheStore.getByKey(pointer.key);
  if (!cached) {
    delete queryMap[key];
    writeQueryMap(queryMap);
    return null;
  }
  return {
    latitude: cached.lat,
    longitude: cached.lng,
    displayName: cached.addressLabel,
    countryCode: cached.countryCode,
    districtName: cached.districtName,
    cityName: cached.cityName,
    street: cached.street,
    houseNumber: cached.houseNumber,
    postalCode: cached.postalCode,
  };
}

export function setForwardHistory(query: string, value: OsmForwardGeocodeHit, nowMs: number): void {
  const queryKey = normalizeQuery(query);
  if (!queryKey) return;
  const locationKey = locationHistoryCacheStore.makeKey(value.latitude, value.longitude, 'ru');
  locationHistoryCacheStore.set({
    key: locationKey,
    lat: value.latitude,
    lng: value.longitude,
    lang: 'ru',
    addressLabel: value.displayName,
    countryCode: value.countryCode,
    districtName: value.districtName,
    cityName: value.cityName,
    street: value.street,
    houseNumber: value.houseNumber,
    postalCode: value.postalCode,
    provider: 'history',
    completenessScore: 0,
    createdAtMs: nowMs,
    expiresAtMs: nowMs + LOCATION_HISTORY_TTL_MS,
    schemaVersion: 1,
  });
  const queryMap = readQueryMap();
  queryMap[queryKey] = { key: locationKey, createdAtMs: nowMs };
  writeQueryMap(queryMap);
}

export function clearForwardHistoryForTests(): void {
  locationHistoryCacheStore.clear();
  writeQueryMap({});
}
