import { formatCoordinateFallbackLabel } from '../format/formatCoordinateFallback';
import {
  logReverseGeocodeOutcome,
  logReverseGeocodeStart,
} from '../logging';
import type { LocationAddressParts, ResolveAddressFromLatLngOptions } from '../types';
import { fetchExpoReverseGeocode } from './expoReverse';
import { resolveYandexGeocodeConfig } from './geocodeProvider';
import { fetchOsmReverseGeocode } from './osmReverse';
import { fetchYandexReverseGeocode } from './yandexGeocode';

export async function resolveAddressFromLatLng(
  latitude: number,
  longitude: number,
  options?: ResolveAddressFromLatLngOptions,
): Promise<LocationAddressParts> {
  const lat = Number.isFinite(latitude) ? latitude : 0;
  const lng = Number.isFinite(longitude) ? longitude : 0;
  const acceptLanguage = options?.acceptLanguage ?? 'ru';
  const correlationId = options?.correlationId;
  const pointLabel = options?.coordinateFallbackPointLabel ?? 'Точка';
  const t0 = Date.now();

  if (options?.signal?.aborted) {
    const label = formatCoordinateFallbackLabel(lat, lng, pointLabel);
    logReverseGeocodeOutcome({
      correlationId,
      provider: 'fallback',
      latencyMs: Date.now() - t0,
      degraded: true,
      labelLength: label.length,
    });
    return {
      label,
      provider: 'fallback',
      coordinateOnly: true,
    };
  }

  logReverseGeocodeStart({ correlationId, lat, lng });

  const yandex = resolveYandexGeocodeConfig();
  if (yandex.enabled) {
    const byYandex = await fetchYandexReverseGeocode(lat, lng, {
      apiKey: yandex.apiKey,
      acceptLanguage: acceptLanguage === 'ru' ? 'ru_RU' : 'en_US',
      signal: options?.signal,
      correlationId,
    });
    if (byYandex?.displayName) {
      logReverseGeocodeOutcome({
        correlationId,
        provider: 'yandex',
        latencyMs: Date.now() - t0,
        labelLength: byYandex.displayName.length,
      });
      return {
        label: byYandex.displayName,
        cityName: byYandex.cityName || undefined,
        regionName: byYandex.regionName || undefined,
        districtName: byYandex.districtName || undefined,
        postalCode: byYandex.postalCode || undefined,
        street: byYandex.street || undefined,
        houseNumber: byYandex.houseNumber || undefined,
        provider: 'yandex',
        coordinateOnly: false,
      };
    }
  }

  const osm = await fetchOsmReverseGeocode(lat, lng, {
    acceptLanguage,
    signal: options?.signal,
    correlationId,
  });
  if (osm?.label) {
    logReverseGeocodeOutcome({
      correlationId,
      provider: 'osm',
      latencyMs: Date.now() - t0,
      labelLength: osm.label.length,
    });
    return {
      label: osm.label,
      cityName: osm.cityName || undefined,
      regionName: osm.regionName || undefined,
      districtName: osm.districtName || undefined,
      postalCode: osm.postalCode || undefined,
      street: osm.street || undefined,
      houseNumber: osm.houseNumber || undefined,
      provider: 'osm',
      coordinateOnly: false,
    };
  }

  const expo = await fetchExpoReverseGeocode(lat, lng, {
    correlationId,
    signal: options?.signal,
  });
  if (expo) {
    logReverseGeocodeOutcome({
      correlationId,
      provider: 'expo',
      latencyMs: Date.now() - t0,
      labelLength: expo.label.length,
    });
    return expo;
  }

  const heuristic = options?.localHeuristic?.(lat, lng);
  if (heuristic && heuristic.trim().length > 0) {
    const h = heuristic.trim();
    logReverseGeocodeOutcome({
      correlationId,
      provider: 'local_heuristic',
      latencyMs: Date.now() - t0,
      labelLength: h.length,
    });
    return {
      label: h,
      cityName: h,
      provider: 'fallback',
      coordinateOnly: false,
    };
  }

  const label = formatCoordinateFallbackLabel(lat, lng, pointLabel);
  logReverseGeocodeOutcome({
    correlationId,
    provider: 'fallback',
    latencyMs: Date.now() - t0,
    degraded: true,
    labelLength: label.length,
  });
  return {
    label,
    provider: 'fallback',
    coordinateOnly: true,
  };
}
