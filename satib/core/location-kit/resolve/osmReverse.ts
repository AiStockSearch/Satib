import { logReverseGeocodeStepFailed, sanitizeReverseGeocodeFailureMessage } from '../logging';
import { normalizeWhitespaceAddress } from '../normalize/addressString';
import { parseOsmAddressParts } from '../normalize/osmPayload';
import { getOsmReverseCachedRow, setOsmReverseCacheRow } from './osmReverseCache';

export type OsmReverseGeocodeRow = {
  label: string;
  countryCode: string;
  cityName: string;
  regionName: string;
  districtName: string;
  postalCode: string;
  street: string;
  houseNumber: string;
};

type NominatimReverseJson = {
  display_name?: string;
  address?: {
    city?: string;
    town?: string;
    village?: string;
    municipality?: string;
    county?: string;
    state?: string;
    region?: string;
    city_district?: string;
    suburb?: string;
    postcode?: string;
    road?: string;
    pedestrian?: string;
    footway?: string;
    path?: string;
    house_number?: string;
    country_code?: string;
  };
};

export type FetchOsmReverseGeocodeOptions = {
  acceptLanguage: string;
  signal?: AbortSignal;
  correlationId?: string;
};

/**
 * Обратный геокодинг через Nominatim: TTL-кэш по координатам хранит label + city + region.
 */
export async function fetchOsmReverseGeocode(
  latitude: number,
  longitude: number,
  options: FetchOsmReverseGeocodeOptions,
): Promise<OsmReverseGeocodeRow | null> {
  const lat = Number.isFinite(latitude) ? latitude : 0;
  const lng = Number.isFinite(longitude) ? longitude : 0;
  const now = Date.now();
  const cached = getOsmReverseCachedRow(lat, lng, now);
  if (cached) {
    return cached;
  }

  if (options.signal?.aborted) {
    return null;
  }

  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(
    lng,
  )}&accept-language=${encodeURIComponent(options.acceptLanguage)}`;

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: options.signal,
    });
    if (!response.ok) {
      const statusCode = typeof response.status === 'number' ? response.status : NaN;
      logReverseGeocodeStepFailed({
        correlationId: options.correlationId,
        step: 'osm',
        message: Number.isFinite(statusCode) ? `http_${statusCode}` : 'http_error',
      });
      return null;
    }
    const data = (await response.json()) as NominatimReverseJson;
    if (!data.display_name) {
      return null;
    }
    const normalized = normalizeWhitespaceAddress(data.display_name);
    if (normalized.length === 0) {
      return null;
    }
    const parsed = parseOsmAddressParts(data);
    const row: OsmReverseGeocodeRow = {
      label: normalized,
      countryCode: normalizeWhitespaceAddress(data.address?.country_code ?? '').toUpperCase(),
      cityName: parsed.cityName,
      regionName: parsed.regionName,
      districtName: normalizeWhitespaceAddress(data.address?.city_district ?? data.address?.suburb ?? ''),
      postalCode: normalizeWhitespaceAddress(data.address?.postcode ?? ''),
      street: normalizeWhitespaceAddress(
        data.address?.road ?? data.address?.pedestrian ?? data.address?.footway ?? data.address?.path ?? '',
      ),
      houseNumber: normalizeWhitespaceAddress(data.address?.house_number ?? ''),
    };
    setOsmReverseCacheRow(lat, lng, row, now);
    return row;
  } catch (e) {
    logReverseGeocodeStepFailed({
      correlationId: options.correlationId,
      step: 'osm',
      message: sanitizeReverseGeocodeFailureMessage(e),
    });
    return null;
  }
}
