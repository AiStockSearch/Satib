import type { LocationAddressParts } from '../../types';
import { LOCATION_HISTORY_TTL_MS, locationHistoryCacheStore } from '../../cache/locationCacheSingleton';

function completenessScore(value: LocationAddressParts): number {
  let score = 0;
  if (value.countryCode) score += 1;
  if (value.districtName) score += 1;
  if (value.cityName) score += 1;
  if (value.street) score += 1;
  if (value.houseNumber) score += 1;
  if (value.postalCode) score += 1;
  return score;
}

export function getReverseHistory(lat: number, lng: number, nowMs: number): LocationAddressParts | null {
  const cached = locationHistoryCacheStore.getByCoordinate(lat, lng, 'ru');
  if (!cached) return null;
  if (nowMs >= cached.expiresAtMs) return null;
  return {
    label: cached.addressLabel,
    cityName: cached.cityName,
    regionName: undefined,
    districtName: cached.districtName,
    postalCode: cached.postalCode,
    street: cached.street,
    houseNumber: cached.houseNumber,
    countryCode: cached.countryCode,
    provider: cached.provider === 'history' ? 'fallback' : cached.provider,
    coordinateOnly: false,
  };
}

export function setReverseHistory(lat: number, lng: number, value: LocationAddressParts, nowMs: number): void {
  const key = locationHistoryCacheStore.makeKey(lat, lng, 'ru');
  locationHistoryCacheStore.set({
    key,
    lat,
    lng,
    lang: 'ru',
    addressLabel: value.label,
    countryCode: value.countryCode,
    districtName: value.districtName,
    cityName: value.cityName,
    street: value.street,
    houseNumber: value.houseNumber,
    postalCode: value.postalCode,
    provider: value.provider,
    completenessScore: completenessScore(value),
    createdAtMs: nowMs,
    expiresAtMs: nowMs + LOCATION_HISTORY_TTL_MS,
    schemaVersion: 1,
  });
}

export function clearReverseHistoryForTests(): void {
  locationHistoryCacheStore.clear();
}
