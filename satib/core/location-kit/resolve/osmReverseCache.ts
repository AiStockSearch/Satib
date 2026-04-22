const OSM_REVERSE_CACHE_TTL_MS = 5 * 60 * 1000;

/** Полная строка обратного геокода OSM (кэшируем целиком, чтобы city/region не терялись). */
export type OsmReverseGeocodeCacheEntry = {
  label: string;
  countryCode: string;
  cityName: string;
  regionName: string;
  districtName: string;
  postalCode: string;
  street: string;
  houseNumber: string;
};

const osmReverseCache = new Map<string, { entry: OsmReverseGeocodeCacheEntry; createdAtMs: number }>();

export function buildOsmReverseCacheKey(latitude: number, longitude: number): string {
  return `${latitude.toFixed(6)}:${longitude.toFixed(6)}`;
}

export function getOsmReverseCachedRow(
  latitude: number,
  longitude: number,
  nowMs: number,
): OsmReverseGeocodeCacheEntry | null {
  const cacheKey = buildOsmReverseCacheKey(latitude, longitude);
  const cached = osmReverseCache.get(cacheKey);
  if (cached && nowMs - cached.createdAtMs < OSM_REVERSE_CACHE_TTL_MS) {
    return cached.entry;
  }
  return null;
}

export function setOsmReverseCacheRow(
  latitude: number,
  longitude: number,
  entry: OsmReverseGeocodeCacheEntry,
  nowMs: number,
): void {
  const cacheKey = buildOsmReverseCacheKey(latitude, longitude);
  osmReverseCache.set(cacheKey, { entry, createdAtMs: nowMs });
}

export function clearOsmReverseCacheForTests(): void {
  osmReverseCache.clear();
}
