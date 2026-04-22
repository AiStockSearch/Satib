import { formatCoordinateFallbackLabel } from '../format/formatCoordinateFallback';
import {
  logReverseGeocodeOutcome,
  logReverseGeocodeStart,
} from '../logging';
import type { LocationAddressParts, ResolveAddressFromLatLngOptions } from '../types';
import {
  createDefaultLayerContext,
  createReverseGeocodePipeline,
} from './pipeline/layers';
import { setReverseHistory } from './pipeline/historyCache';
import { hasRequiredAddressFields } from './pipeline/requiredFields';
import type { ReverseGeocodeLayerInput } from './pipeline/types';

const resolveViaPipeline = createReverseGeocodePipeline();

export async function resolveAddressFromLatLng(
  latitude: number,
  longitude: number,
  options?: ResolveAddressFromLatLngOptions,
): Promise<LocationAddressParts> {
  const hasFiniteCoordinates = Number.isFinite(latitude) && Number.isFinite(longitude);
  const lat = hasFiniteCoordinates ? latitude : 0;
  const lng = hasFiniteCoordinates ? longitude : 0;
  const acceptLanguage = options?.acceptLanguage ?? 'ru';
  const correlationId = options?.correlationId;
  const pointLabel = options?.coordinateFallbackPointLabel ?? 'Точка';
  const startedAtMs = Date.now();

  logReverseGeocodeStart({ correlationId, lat, lng });
  if (!hasFiniteCoordinates) {
    const fallbackLabel = formatCoordinateFallbackLabel(lat, lng, pointLabel);
    logReverseGeocodeOutcome({
      correlationId,
      provider: 'fallback',
      latencyMs: Date.now() - startedAtMs,
      degraded: true,
      labelLength: fallbackLabel.length,
    });
    return {
      label: fallbackLabel,
      provider: 'fallback',
      coordinateOnly: true,
    };
  }

  const input: ReverseGeocodeLayerInput = {
    lat,
    lng,
    acceptLanguage,
    pointLabel,
    startedAtMs,
    options,
  };
  const context = createDefaultLayerContext({
    correlationId,
    abortSignal: options?.signal,
  });
  const resolved = await resolveViaPipeline(input, context);
  const fallbackLabel = formatCoordinateFallbackLabel(lat, lng, pointLabel);
  const result: LocationAddressParts = resolved ?? {
    label: fallbackLabel,
    provider: 'fallback',
    coordinateOnly: true,
  };
  logReverseGeocodeOutcome({
    correlationId,
    provider: result.provider,
    latencyMs: Date.now() - startedAtMs,
    degraded: result.coordinateOnly === true,
    labelLength: result.label.length,
  });
  if (!result.coordinateOnly && hasRequiredAddressFields(result)) {
    setReverseHistory(lat, lng, result, Date.now());
  }
  return result;
}
