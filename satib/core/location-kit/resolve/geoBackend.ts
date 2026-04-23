import { buildServerApiUrl, getSatibServerBaseUrl } from '@/api/config';
import {
  logForwardGeocodeFailed,
  logGeoReverseHttpError,
  logGeoSuggestHttpError,
  logReverseGeocodeStepFailed,
  sanitizeForwardGeocodeFailureMessage,
  sanitizeReverseGeocodeFailureMessage,
} from '../logging';
import { normalizeWhitespaceAddress } from '../normalize/addressString';
import type { FetchOsmForwardGeocodeOptions, OsmForwardGeocodeHit } from './osmForward';

type GeoBackendAddressNorm = {
  country?: string | null;
  city?: string | null;
  district?: string | null;
  postal_code?: string | null;
  quarter?: string | null;
  street?: string | null;
  house?: string | null;
  block?: string | null;
  entrance?: string | null;
  apartment?: string | null;
  region_code?: string | null;
  manual_coord?: boolean | null;
  source?: string | null;
};

export type GeoBackendReverseResponse = {
  address_raw?: string | null;
  address_norm?: GeoBackendAddressNorm | null;
  region?: string | null;
  regionId?: string | null;
  region_code?: string | null;
  city?: string | null;
  country?: string | null;
  countryCode?: string | null;
  metro?: string | null;
  geocode_precision?: string | null;
  geocode_confidence?: number | null;
};

type GeoBackendPosition = {
  lat?: number | string | null;
  lon?: number | string | null;
};

export type GeoBackendSuggestItem = {
  title?: string | null;
  subtitle?: string | null;
  position?: GeoBackendPosition | null;
  kind?: string | null;
  tags?: string[] | null;
  city?: string | null;
  district?: string | null;
  region?: string | null;
  region_code?: string | null;
  country?: string | null;
  countryCode?: string | null;
  formattedAddress?: string | null;
  uri?: string | null;
};

function getGeoBackendBaseUrl(): string | null {
  const serverBase = getSatibServerBaseUrl();
  if (!serverBase) return null;
  return buildServerApiUrl(serverBase);
}

export function isGeoBackendConfigured(): boolean {
  if (getGeoBackendBaseUrl() === null) return false;
  if (process.env.NODE_ENV === 'test' || typeof process.env.JEST_WORKER_ID === 'string') {
    return String(process.env.EXPO_PUBLIC_ENABLE_GEO_BACKEND_IN_TEST ?? '').trim() === '1';
  }
  if (__DEV__) {
    const override = String(process.env.EXPO_PUBLIC_ENABLE_GEO_BACKEND_IN_DEV ?? '').trim().toLowerCase();
    if (override === '0' || override === 'false' || override === 'off') return false;
    return true;
  }
  return true;
}

function buildGeoUrl(pathWithQuery: string): string | null {
  const base = getGeoBackendBaseUrl();
  if (!base) return null;
  return `${base}${pathWithQuery}`;
}

function toNumber(value: unknown): number | null {
  const parsed = typeof value === 'string' ? Number.parseFloat(value) : Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export async function fetchGeoBackendReverse(
  latitude: number,
  longitude: number,
  options: { signal?: AbortSignal; correlationId?: string } = {},
): Promise<GeoBackendReverseResponse | null> {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
  if (options.signal?.aborted) return null;
  if (!isGeoBackendConfigured()) return null;
  const url = buildGeoUrl(
    `/geo/reverse?lat=${encodeURIComponent(latitude)}&lng=${encodeURIComponent(longitude)}`,
  );
  if (!url) return null;
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: options.signal,
    });
    if (!response.ok) {
      const statusCode = typeof response.status === 'number' ? response.status : NaN;
      if (Number.isFinite(statusCode)) {
        logGeoReverseHttpError({ status: statusCode, correlationId: options.correlationId });
      } else {
        logGeoReverseHttpError({ status: 0, correlationId: options.correlationId });
      }
      logReverseGeocodeStepFailed({
        correlationId: options.correlationId,
        step: 'backend',
        message: Number.isFinite(statusCode) ? `http_${statusCode}` : 'http_error',
      });
      return null;
    }
    const payload = (await response.json()) as unknown;
    if (!isObject(payload)) return null;
    return payload as GeoBackendReverseResponse;
  } catch (error) {
    logReverseGeocodeStepFailed({
      correlationId: options.correlationId,
      step: 'backend',
      message: sanitizeReverseGeocodeFailureMessage(error),
    });
    return null;
  }
}

export async function fetchGeoBackendSuggest(
  query: string,
  options: { signal?: AbortSignal; correlationId?: string } = {},
): Promise<GeoBackendSuggestItem[]> {
  const normalized = normalizeWhitespaceAddress(query);
  if (!normalized || normalized.length < 2) return [];
  if (options.signal?.aborted) return [];
  if (!isGeoBackendConfigured()) return [];
  const url = buildGeoUrl(`/geo/suggest?query=${encodeURIComponent(normalized)}`);
  if (!url) return [];
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: options.signal,
    });
    if (!response.ok) {
      const statusCode = typeof response.status === 'number' ? response.status : NaN;
      if (Number.isFinite(statusCode)) {
        logGeoSuggestHttpError({ status: statusCode, correlationId: options.correlationId });
      } else {
        logGeoSuggestHttpError({ status: 0, correlationId: options.correlationId });
      }
      logForwardGeocodeFailed({
        correlationId: options.correlationId,
        message: Number.isFinite(statusCode) ? `http_${statusCode}` : 'http_error',
      });
      return [];
    }
    const payload = (await response.json()) as unknown;
    return Array.isArray(payload) ? (payload as GeoBackendSuggestItem[]) : [];
  } catch (error) {
    logForwardGeocodeFailed({
      correlationId: options.correlationId,
      message: sanitizeForwardGeocodeFailureMessage(error),
    });
    return [];
  }
}

export async function fetchGeoBackendSuggestCandidates(
  query: string,
  options: FetchOsmForwardGeocodeOptions,
): Promise<OsmForwardGeocodeHit[]> {
  const rows = await fetchGeoBackendSuggest(query, options);
  const mapped: OsmForwardGeocodeHit[] = [];
  for (const item of rows) {
    const latitude = toNumber(item.position?.lat);
    const longitude = toNumber(item.position?.lon);
    if (latitude === null || longitude === null) continue;
    const title = normalizeWhitespaceAddress(item.title ?? '');
    const subtitle = normalizeWhitespaceAddress(item.subtitle ?? '');
    const formatted = normalizeWhitespaceAddress(item.formattedAddress ?? '');
    const displayName = formatted || [title, subtitle].filter(Boolean).join(', ');
    if (!displayName) continue;
    const cityName = normalizeWhitespaceAddress(item.city ?? '');
    const regionName = normalizeWhitespaceAddress(item.region ?? '');
    const districtName = normalizeWhitespaceAddress(item.district ?? '');
    const countryCode = normalizeWhitespaceAddress(item.countryCode ?? '').toUpperCase();
    mapped.push({
      latitude,
      longitude,
      displayName,
      ...(countryCode ? { countryCode } : {}),
      ...(cityName ? { cityName } : {}),
      ...(regionName ? { regionName } : {}),
      ...(districtName ? { districtName } : {}),
    });
  }
  return mapped;
}
