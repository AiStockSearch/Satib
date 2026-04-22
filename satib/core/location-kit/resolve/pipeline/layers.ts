import { uiLogInfo, uiLogWarn } from '@/core/logger';

import { formatCoordinateFallbackLabel } from '../../format/formatCoordinateFallback';
import type { LocationAddressParts } from '../../types';
import { fetchExpoReverseGeocode } from '../expoReverse';
import { resolveYandexGeocodeConfig } from '../geocodeProvider';
import { fetchOsmReverseGeocode } from '../osmReverse';
import { fetchYandexReverseGeocode } from '../yandexGeocode';
import { toLocationAddressFromOsm, toLocationAddressFromYandex } from './adapters';
import { createLayerResolver } from './factory';
import { getReverseHistory } from './historyCache';
import { withLayerTelemetry } from './interceptors';
import { hasRequiredAddressFields } from './requiredFields';
import type { LayerContext, ReverseGeocodeLayer, ReverseGeocodeLayerInput } from './types';

function dropIncompleteAddress(
  value: LocationAddressParts | null,
  source: 'history' | 'expo' | 'osm' | 'yandex',
  context: LayerContext,
): LocationAddressParts | null {
  if (!value) {
    return null;
  }
  if (hasRequiredAddressFields(value)) {
    return value;
  }
  context.logger?.warn('locationKit.reverse.incomplete_fields', {
    source,
    correlationId: context.correlationId,
  });
  return null;
}

const historyLayer: ReverseGeocodeLayer = async (
  input: ReverseGeocodeLayerInput,
  context: LayerContext,
): Promise<LocationAddressParts | null> => {
  const hit = getReverseHistory(input.lat, input.lng, Date.now());
  return dropIncompleteAddress(hit, 'history', context);
};

const yandexLayer: ReverseGeocodeLayer = async (
  input: ReverseGeocodeLayerInput,
  context: LayerContext,
): Promise<LocationAddressParts | null> => {
  const yandex = resolveYandexGeocodeConfig();
  if (!yandex.enabled) {
    return null;
  }
  const byYandex = await fetchYandexReverseGeocode(input.lat, input.lng, {
    apiKey: yandex.apiKey,
    acceptLanguage: input.acceptLanguage === 'ru' ? 'ru_RU' : 'en_US',
    signal: context.abortSignal,
    correlationId: context.correlationId,
  });
  return dropIncompleteAddress(byYandex ? toLocationAddressFromYandex(byYandex) : null, 'yandex', context);
};

const osmLayer: ReverseGeocodeLayer = async (
  input: ReverseGeocodeLayerInput,
  context: LayerContext,
): Promise<LocationAddressParts | null> => {
  const byOsm = await fetchOsmReverseGeocode(input.lat, input.lng, {
    acceptLanguage: input.acceptLanguage,
    signal: context.abortSignal,
    correlationId: context.correlationId,
  });
  return dropIncompleteAddress(byOsm ? toLocationAddressFromOsm(byOsm) : null, 'osm', context);
};

const expoLayer: ReverseGeocodeLayer = async (
  input: ReverseGeocodeLayerInput,
  context: LayerContext,
): Promise<LocationAddressParts | null> => {
  const expo = await fetchExpoReverseGeocode(input.lat, input.lng, {
    signal: context.abortSignal,
    correlationId: context.correlationId,
  });
  return dropIncompleteAddress(expo, 'expo', context);
};

const localHeuristicLayer: ReverseGeocodeLayer = async (
  input: ReverseGeocodeLayerInput,
): Promise<LocationAddressParts | null> => {
  const heuristic = input.options?.localHeuristic?.(input.lat, input.lng);
  if (!heuristic || heuristic.trim().length === 0) {
    return null;
  }
  const h = heuristic.trim();
  return {
    label: h,
    cityName: h,
    provider: 'fallback',
    coordinateOnly: false,
  };
};

const coordinateFallbackLayer: ReverseGeocodeLayer = async (
  input: ReverseGeocodeLayerInput,
): Promise<LocationAddressParts | null> => {
  const label = formatCoordinateFallbackLabel(input.lat, input.lng, input.pointLabel);
  return {
    label,
    provider: 'fallback',
    coordinateOnly: true,
  };
};

export const REVERSE_GEOCODE_LAYER_ORDER = Object.freeze([
  'history',
  'expo',
  'osm',
  'yandex',
  'local_heuristic',
  'fallback',
] as const);

const baseLayers: Array<ReverseGeocodeLayer> = [
  withLayerTelemetry(REVERSE_GEOCODE_LAYER_ORDER[0], historyLayer),
  withLayerTelemetry(REVERSE_GEOCODE_LAYER_ORDER[1], expoLayer),
  withLayerTelemetry(REVERSE_GEOCODE_LAYER_ORDER[2], osmLayer),
  withLayerTelemetry(REVERSE_GEOCODE_LAYER_ORDER[3], yandexLayer),
  withLayerTelemetry(REVERSE_GEOCODE_LAYER_ORDER[4], localHeuristicLayer),
  withLayerTelemetry(REVERSE_GEOCODE_LAYER_ORDER[5], coordinateFallbackLayer),
];

export function createReverseGeocodePipeline(
  layers: Array<ReverseGeocodeLayer> = baseLayers,
): ReverseGeocodeLayer {
  return createLayerResolver(layers);
}

export function createDefaultLayerContext(input: {
  correlationId?: string;
  abortSignal?: AbortSignal;
  userId?: string;
}): LayerContext {
  return Object.freeze({
    correlationId: input.correlationId,
    abortSignal: input.abortSignal,
    userId: input.userId,
    logger: {
      info: (event, payload) => uiLogInfo(event, payload),
      warn: (event, payload) => uiLogWarn(event, payload),
    },
  });
}
