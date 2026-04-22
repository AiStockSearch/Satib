import { logForwardGeocodeFailed, sanitizeForwardGeocodeFailureMessage } from '../logging';
import { normalizeWhitespaceAddress } from '../normalize/addressString';

type NominatimSearchRow = {
  lat?: string;
  lon?: string;
  display_name?: string;
  address?: {
    road?: string;
    pedestrian?: string;
    footway?: string;
    path?: string;
    house_number?: string;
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
    country_code?: string;
  };
};

export type FetchOsmForwardGeocodeOptions = {
  acceptLanguage: string;
  signal?: AbortSignal;
  correlationId?: string;
};

export type OsmForwardGeocodeHit = {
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

/**
 * Прямой геокодинг через Nominatim search: первая подходящая точка (для ручного адреса в мастере объявления).
 */
export async function fetchOsmForwardGeocodeFirst(
  query: string,
  options: FetchOsmForwardGeocodeOptions,
): Promise<OsmForwardGeocodeHit | null> {
  const list = await fetchOsmForwardGeocodeCandidates(query, options);
  return list[0] ?? null;
}

export async function fetchOsmForwardGeocodeCandidates(
  query: string,
  options: FetchOsmForwardGeocodeOptions,
): Promise<OsmForwardGeocodeHit[]> {
  const q = normalizeWhitespaceAddress(query);
  if (!q) {
    return [];
  }

  if (options.signal?.aborted) {
    return [];
  }

  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=5&q=${encodeURIComponent(
    q,
  )}&accept-language=${encodeURIComponent(options.acceptLanguage)}`;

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
      return [];
    }
    const data = (await response.json()) as NominatimSearchRow[];
    const rows = Array.isArray(data) ? data : [];
    const mapped: OsmForwardGeocodeHit[] = [];
    for (const row of rows) {
      if (!row?.lat || !row?.lon) continue;
      const latitude = Number.parseFloat(row.lat);
      const longitude = Number.parseFloat(row.lon);
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;
      const displayName = row.display_name
        ? normalizeWhitespaceAddress(row.display_name)
        : q;
      const street = normalizeWhitespaceAddress(
        row.address?.road ?? row.address?.pedestrian ?? row.address?.footway ?? row.address?.path ?? '',
      );
      const houseNumber = normalizeWhitespaceAddress(row.address?.house_number ?? '');
      const cityName = normalizeWhitespaceAddress(
        row.address?.city ??
          row.address?.town ??
          row.address?.village ??
          row.address?.municipality ??
          row.address?.county ??
          '',
      );
      const regionName = normalizeWhitespaceAddress(row.address?.state ?? row.address?.region ?? '');
      const districtName = normalizeWhitespaceAddress(row.address?.city_district ?? row.address?.suburb ?? '');
      const postalCode = normalizeWhitespaceAddress(row.address?.postcode ?? '');
      const countryCode = normalizeWhitespaceAddress(row.address?.country_code ?? '').toUpperCase();
      mapped.push({
        latitude,
        longitude,
        displayName: displayName.length > 0 ? displayName : q,
        ...(countryCode ? { countryCode } : {}),
        ...(street ? { street } : {}),
        ...(houseNumber ? { houseNumber } : {}),
        ...(cityName ? { cityName } : {}),
        ...(regionName ? { regionName } : {}),
        ...(districtName ? { districtName } : {}),
        ...(postalCode ? { postalCode } : {}),
      });
    }
    return mapped;
  } catch (e) {
    logForwardGeocodeFailed({
      correlationId: options.correlationId,
      message: sanitizeForwardGeocodeFailureMessage(e),
    });
    return [];
  }
}
