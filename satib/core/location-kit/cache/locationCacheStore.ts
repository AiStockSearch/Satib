import { createSyncStorage } from '@/core/storage';

export type LocationCacheKey = string;

export type CachedLocation = {
  key: LocationCacheKey;
  lat: number;
  lng: number;
  lang: string;
  addressLabel: string;
  countryCode?: string;
  districtName?: string;
  cityName?: string;
  street?: string;
  houseNumber?: string;
  postalCode?: string;
  provider: 'history' | 'expo' | 'osm' | 'yandex' | 'fallback';
  completenessScore: number;
  createdAtMs: number;
  updatedAtMs: number;
  expiresAtMs: number;
  accessAtMs: number;
  schemaVersion: 1;
};

export type CacheStats = {
  totalEntries: number;
  expiredEntries: number;
  hitCount: number;
  missCount: number;
  evictedByLru: number;
};

export interface LocationCacheStore {
  makeKey(lat: number, lng: number, lang?: string): LocationCacheKey;
  getByKey(key: LocationCacheKey): CachedLocation | null;
  getByCoordinate(lat: number, lng: number, lang?: string): CachedLocation | null;
  set(entry: Omit<CachedLocation, 'accessAtMs' | 'updatedAtMs'>): void;
  touch(key: LocationCacheKey): void;
  prune(): { removedExpired: number; removedLru: number };
  clear(): void;
  stats(): CacheStats;
}

type CreateLocationCacheStoreOptions = {
  id?: string;
  ttlMs?: number;
  maxEntries?: number;
  now?: () => number;
};

const DEFAULT_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const DEFAULT_MAX_ENTRIES = 5000;
const STORAGE_KEY = '@satib/location-kit/location-cache-v1';

type PersistedCache = {
  schemaVersion: 1;
  entries: Record<LocationCacheKey, CachedLocation>;
};

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function toNormalizedLanguage(raw?: string): string {
  return String(raw ?? 'ru').trim().toLowerCase() || 'ru';
}

function buildKey(lat: number, lng: number, lang?: string): LocationCacheKey {
  return `geo:${lat.toFixed(6)}:${lng.toFixed(6)}:${toNormalizedLanguage(lang)}`;
}

function sameEntryPayload(a: CachedLocation, b: CachedLocation): boolean {
  return (
    a.addressLabel === b.addressLabel &&
    a.countryCode === b.countryCode &&
    a.districtName === b.districtName &&
    a.cityName === b.cityName &&
    a.street === b.street &&
    a.houseNumber === b.houseNumber &&
    a.postalCode === b.postalCode &&
    a.provider === b.provider &&
    a.completenessScore === b.completenessScore &&
    a.lat === b.lat &&
    a.lng === b.lng &&
    a.lang === b.lang
  );
}

export function createLocationCacheStore(options?: CreateLocationCacheStoreOptions): LocationCacheStore {
  const storage = createSyncStorage({ id: options?.id ?? 'locationKit.locationCache' });
  const ttlMs = Math.max(1, options?.ttlMs ?? DEFAULT_TTL_MS);
  const maxEntries = Math.max(1, options?.maxEntries ?? DEFAULT_MAX_ENTRIES);
  const now = options?.now ?? (() => Date.now());

  let hitCount = 0;
  let missCount = 0;
  let expiredEntries = 0;
  let evictedByLru = 0;

  function readAll(): Record<LocationCacheKey, CachedLocation> {
    const persisted = storage.getJson<PersistedCache>(STORAGE_KEY);
    if (!persisted || persisted.schemaVersion !== 1 || !persisted.entries) {
      return {};
    }
    return { ...persisted.entries };
  }

  function writeAll(entries: Record<LocationCacheKey, CachedLocation>): void {
    storage.setJson<PersistedCache>(STORAGE_KEY, {
      schemaVersion: 1,
      entries,
    });
  }

  function removeExpired(entries: Record<LocationCacheKey, CachedLocation>): number {
    const ts = now();
    let removed = 0;
    for (const [key, value] of Object.entries(entries)) {
      if (ts >= value.expiresAtMs) {
        delete entries[key];
        removed += 1;
      }
    }
    if (removed > 0) {
      expiredEntries += removed;
    }
    return removed;
  }

  function removeByLru(entries: Record<LocationCacheKey, CachedLocation>): number {
    const all = Object.values(entries);
    if (all.length <= maxEntries) return 0;
    all.sort((a, b) => a.accessAtMs - b.accessAtMs);
    const toDelete = all.length - maxEntries;
    for (let i = 0; i < toDelete; i += 1) {
      delete entries[all[i].key];
    }
    evictedByLru += toDelete;
    return toDelete;
  }

  function makeKey(lat: number, lng: number, lang?: string): LocationCacheKey {
    return buildKey(lat, lng, lang);
  }

  function getByKey(key: LocationCacheKey): CachedLocation | null {
    const entries = readAll();
    const removedExpired = removeExpired(entries);
    if (removedExpired > 0) {
      writeAll(entries);
    }
    const entry = entries[key];
    if (!entry) {
      missCount += 1;
      return null;
    }
    hitCount += 1;
    const touched: CachedLocation = {
      ...entry,
      accessAtMs: now(),
    };
    entries[key] = touched;
    writeAll(entries);
    return { ...touched };
  }

  function getByCoordinate(lat: number, lng: number, lang?: string): CachedLocation | null {
    return getByKey(makeKey(lat, lng, lang));
  }

  function set(entry: Omit<CachedLocation, 'accessAtMs' | 'updatedAtMs'>): void {
    if (!isFiniteNumber(entry.lat) || !isFiniteNumber(entry.lng)) {
      return;
    }
    const ts = now();
    const key = entry.key || makeKey(entry.lat, entry.lng, entry.lang);
    const normalized: CachedLocation = {
      ...entry,
      key,
      lang: toNormalizedLanguage(entry.lang),
      updatedAtMs: ts,
      accessAtMs: ts,
      expiresAtMs: entry.expiresAtMs > ts ? entry.expiresAtMs : ts + ttlMs,
      schemaVersion: 1,
    };
    const entries = readAll();
    const existing = entries[key];
    if (existing && sameEntryPayload(existing, normalized)) {
      entries[key] = {
        ...existing,
        updatedAtMs: ts,
        accessAtMs: ts,
        expiresAtMs: normalized.expiresAtMs,
      };
      writeAll(entries);
      return;
    }
    entries[key] = normalized;
    removeExpired(entries);
    removeByLru(entries);
    writeAll(entries);
  }

  function touch(key: LocationCacheKey): void {
    const entries = readAll();
    const current = entries[key];
    if (!current) return;
    entries[key] = {
      ...current,
      accessAtMs: now(),
    };
    writeAll(entries);
  }

  function prune(): { removedExpired: number; removedLru: number } {
    const entries = readAll();
    const removedExpired = removeExpired(entries);
    const removedLru = removeByLru(entries);
    if (removedExpired > 0 || removedLru > 0) {
      writeAll(entries);
    }
    return { removedExpired, removedLru };
  }

  function clear(): void {
    writeAll({});
  }

  function stats(): CacheStats {
    const entries = readAll();
    return {
      totalEntries: Object.keys(entries).length,
      expiredEntries,
      hitCount,
      missCount,
      evictedByLru,
    };
  }

  return {
    makeKey,
    getByKey,
    getByCoordinate,
    set,
    touch,
    prune,
    clear,
    stats,
  };
}
