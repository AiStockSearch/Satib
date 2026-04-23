import { uiLogInfo, uiLogWarn } from '@/core/logger';

import { formatCoordinateFallbackLabel } from '../../format/formatCoordinateFallback';
import type { LocationAddressParts } from '../../types';
import { fetchExpoReverseGeocode } from '../expoReverse';
import { fetchGeoBackendReverse } from '../geoBackend';
import { fetchOsmReverseGeocode } from '../osmReverse';
import { toLocationAddressFromGeoBackend, toLocationAddressFromOsm } from './adapters';
import { createLayerResolver } from './factory';
import { getReverseHistory } from './historyCache';
import { withLayerTelemetry } from './interceptors';
import { hasRequiredAddressFields } from './requiredFields';
import type { LayerContext, ReverseGeocodeLayer, ReverseGeocodeLayerInput } from './types';

function dropIncompleteAddress(
  value: LocationAddressParts | null,
  source: 'history' | 'backend' | 'expo' | 'osm' | 'yandex',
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

const backendLayer: ReverseGeocodeLayer = async (
  input: ReverseGeocodeLayerInput,
  context: LayerContext,
): Promise<LocationAddressParts | null> => {
  const payload = await fetchGeoBackendReverse(input.lat, input.lng, {
    signal: context.abortSignal,
    correlationId: context.correlationId,
  });
  return dropIncompleteAddress(
    payload ? toLocationAddressFromGeoBackend(payload) : null,
    'backend',
    context,
  );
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
  'backend',
  'osm',
  'expo',
  'local_heuristic',
  'fallback',
] as const);

const baseLayers: Array<ReverseGeocodeLayer> = [
  withLayerTelemetry(REVERSE_GEOCODE_LAYER_ORDER[0], historyLayer),
  withLayerTelemetry(REVERSE_GEOCODE_LAYER_ORDER[1], backendLayer),
  withLayerTelemetry(REVERSE_GEOCODE_LAYER_ORDER[2], osmLayer),
  withLayerTelemetry(REVERSE_GEOCODE_LAYER_ORDER[3], expoLayer),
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
