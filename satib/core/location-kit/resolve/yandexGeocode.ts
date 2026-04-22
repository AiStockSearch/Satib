import { logForwardGeocodeFailed, sanitizeForwardGeocodeFailureMessage } from '../logging';
import { normalizeWhitespaceAddress } from '../normalize/addressString';
import { uiLogInfo } from '@/core/logger';
import { createSyncStorage } from '@/core/storage';

type YandexAddressComponent = {
  kind?: string;
  name?: string;
};

type YandexGeoObject = {
  metaDataProperty?: {
    GeocoderMetaData?: {
      text?: string;
      Address?: {
        formatted?: string;
        Components?: YandexAddressComponent[];
      };
    };
  };
  Point?: {
    pos?: string;
  };
};

type YandexMember = {
  GeoObject?: YandexGeoObject;
};

type YandexResponse = {
  response?: {
    GeoObjectCollection?: {
      featureMember?: YandexMember[];
    };
  };
};

export type YandexGeocodeHit = {
  latitude: number;
  longitude: number;
  displayName: string;
  countryCode?: string;
  street?: string;
  houseNumber?: string;
  cityName?: string;
  regionName?: string;
  districtName?: string;
  postalCode?: string;
};

const YANDEX_FORWARD_CACHE_LIMIT = 200;
const YANDEX_REVERSE_CACHE_LIMIT = 400;

const yandexForwardCache = new Map<string, YandexGeocodeHit | null>();
const yandexReverseCache = new Map<string, YandexGeocodeHit | null>();
const yandexGeocodeCacheStorage = createSyncStorage({ id: 'locationKit.yandexGeocodeCache' });
const YANDEX_FORWARD_STORAGE_KEY = '@satib/location-kit/yandex-forward-cache-v1';
const YANDEX_REVERSE_STORAGE_KEY = '@satib/location-kit/yandex-reverse-cache-v1';
let yandexCacheHydrated = false;

type FetchYandexGeocodeOptions = {
  apiKey: string;
  acceptLanguage: string;
  signal?: AbortSignal;
  correlationId?: string;
  results?: number;
};

type PersistedYandexCache = {
  entries: Array<[string, YandexGeocodeHit | null]>;
};

function hydrateYandexCacheIfNeeded(): void {
  if (yandexCacheHydrated) return;
  yandexCacheHydrated = true;
  const forward = yandexGeocodeCacheStorage.getJson<PersistedYandexCache>(YANDEX_FORWARD_STORAGE_KEY);
  const reverse = yandexGeocodeCacheStorage.getJson<PersistedYandexCache>(YANDEX_REVERSE_STORAGE_KEY);
  if (forward?.entries) {
    for (const [key, value] of forward.entries) {
      yandexForwardCache.set(key, value);
    }
  }
  if (reverse?.entries) {
    for (const [key, value] of reverse.entries) {
      yandexReverseCache.set(key, value);
    }
  }
}

function persistYandexCache(
  storageKey: string,
  cache: Map<string, YandexGeocodeHit | null>,
  limit: number,
): void {
  // Пишем в MMKV только хвост LRU-словаря.
  const entries = Array.from(cache.entries()).slice(-limit);
  yandexGeocodeCacheStorage.setJson<PersistedYandexCache>(storageKey, { entries });
}

function rememberCacheEntry<T>(cache: Map<string, T>, key: string, value: T, limit: number): void {
  if (cache.has(key)) {
    cache.delete(key);
  }
  cache.set(key, value);
  if (cache.size > limit) {
    const oldest = cache.keys().next().value;
    if (typeof oldest === 'string') {
      cache.delete(oldest);
    }
  }
}

function buildForwardCacheKey(query: string, lang: string): string {
  return `${lang}:${normalizeWhitespaceAddress(query).toLowerCase()}`;
}

function buildReverseCacheKey(latitude: number, longitude: number, lang: string): string {
  // Держим точность до 6 знаков после запятой, чтобы не плодить дубликаты при минимальном дрожании координаты.
  return `${lang}:${latitude.toFixed(6)}:${longitude.toFixed(6)}`;
}

function parseYandexPos(value?: string): { latitude: number; longitude: number } | null {
  const [lonRaw, latRaw] = String(value ?? '').trim().split(/\s+/);
  const longitude = Number.parseFloat(lonRaw ?? '');
  const latitude = Number.parseFloat(latRaw ?? '');
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }
  return { latitude, longitude };
}

function pickComponent(components: YandexAddressComponent[], kinds: string[]): string | undefined {
  const hit = components.find((item) => item.kind && kinds.includes(item.kind));
  const value = normalizeWhitespaceAddress(hit?.name ?? '');
  return value || undefined;
}

function toHit(geoObject: YandexGeoObject, fallbackLabel: string): YandexGeocodeHit | null {
  const pos = parseYandexPos(geoObject.Point?.pos);
  if (!pos) {
    return null;
  }
  const meta = geoObject.metaDataProperty?.GeocoderMetaData;
  const components = meta?.Address?.Components ?? [];
  const displayName = normalizeWhitespaceAddress(
    meta?.Address?.formatted ?? meta?.text ?? fallbackLabel,
  );
  return {
    latitude: pos.latitude,
    longitude: pos.longitude,
    displayName: displayName || fallbackLabel,
    countryCode: pickComponent(components, ['country_code'])?.toUpperCase(),
    street: pickComponent(components, ['street']),
    houseNumber: pickComponent(components, ['house']),
    cityName: pickComponent(components, ['locality', 'province']),
    regionName: pickComponent(components, ['area']),
    districtName: pickComponent(components, ['district']),
    postalCode: pickComponent(components, ['postal_code']),
  };
}

async function fetchYandex(geocode: string, options: FetchYandexGeocodeOptions): Promise<YandexGeocodeHit | null> {
  const results = Math.max(1, Math.min(options.results ?? 1, 10));
  const url = `https://geocode-maps.yandex.ru/1.x/?apikey=${encodeURIComponent(
    options.apiKey,
  )}&format=json&lang=${encodeURIComponent(options.acceptLanguage)}&results=${results}&geocode=${encodeURIComponent(
    geocode,
  )}`;

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: options.signal,
    });
    if (!response.ok) {
      const statusCode = typeof response.status === 'number' ? response.status : NaN;
      logForwardGeocodeFailed({
        correlationId: options.correlationId,
        message: Number.isFinite(statusCode) ? `http_${statusCode}` : 'http_error',
      });
      return null;
    }
    const payload = (await response.json()) as YandexResponse;
    const first = payload.response?.GeoObjectCollection?.featureMember?.[0]?.GeoObject;
    if (!first) {
      return null;
    }
    return toHit(first, geocode);
  } catch (e) {
    logForwardGeocodeFailed({
      correlationId: options.correlationId,
      message: sanitizeForwardGeocodeFailureMessage(e),
    });
    return null;
  }
}

export async function fetchYandexForwardGeocodeFirst(
  query: string,
  options: FetchYandexGeocodeOptions,
): Promise<YandexGeocodeHit | null> {
  const list = await fetchYandexForwardGeocodeCandidates(query, options);
  return list[0] ?? null;
}

export async function fetchYandexForwardGeocodeCandidates(
  query: string,
  options: FetchYandexGeocodeOptions,
): Promise<YandexGeocodeHit[]> {
  hydrateYandexCacheIfNeeded();
  const q = normalizeWhitespaceAddress(query);
  if (!q) {
    return [];
  }
  if (options.signal?.aborted) {
    return [];
  }
  const cacheKey = buildForwardCacheKey(q, options.acceptLanguage);
  if (yandexForwardCache.has(cacheKey)) {
    uiLogInfo('locationKit.yandex.forward.cache_hit', { cacheKey });
    const cached = yandexForwardCache.get(cacheKey);
    return cached ? [{ ...cached }] : [];
  }
  uiLogInfo('locationKit.yandex.forward.cache_miss', { cacheKey });
  const hit = await fetchYandex(q, { ...options, results: 5 });
  rememberCacheEntry(yandexForwardCache, cacheKey, hit, YANDEX_FORWARD_CACHE_LIMIT);
  persistYandexCache(YANDEX_FORWARD_STORAGE_KEY, yandexForwardCache, YANDEX_FORWARD_CACHE_LIMIT);
  return hit ? [hit] : [];
}

export async function fetchYandexReverseGeocode(
  latitude: number,
  longitude: number,
  options: FetchYandexGeocodeOptions,
): Promise<YandexGeocodeHit | null> {
  hydrateYandexCacheIfNeeded();
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }
  if (options.signal?.aborted) {
    return null;
  }
  const cacheKey = buildReverseCacheKey(latitude, longitude, options.acceptLanguage);
  if (yandexReverseCache.has(cacheKey)) {
    uiLogInfo('locationKit.yandex.reverse.cache_hit', { cacheKey });
    const cached = yandexReverseCache.get(cacheKey);
    return cached ? { ...cached } : null;
  }
  uiLogInfo('locationKit.yandex.reverse.cache_miss', { cacheKey });
  const hit = await fetchYandex(`${longitude},${latitude}`, options);
  rememberCacheEntry(yandexReverseCache, cacheKey, hit, YANDEX_REVERSE_CACHE_LIMIT);
  persistYandexCache(YANDEX_REVERSE_STORAGE_KEY, yandexReverseCache, YANDEX_REVERSE_CACHE_LIMIT);
  return hit;
}
