import {
  logGeoProviderFallback,
  logReverseGeocodeStepFailed,
  sanitizeReverseGeocodeFailureMessage,
} from '../../logging';
import { isGeoBackendConfigured } from '../geoBackend';

import type { Layer, LayerContext } from './types';

type LayerName = 'history' | 'backend' | 'yandex' | 'osm' | 'expo' | 'local_heuristic' | 'fallback';

function getLatencyMs(startedAtMs: number): number {
  return Math.max(0, Date.now() - startedAtMs);
}

export function withLayerTelemetry<TInput extends { startedAtMs: number }, TOutput>(
  layerName: LayerName,
  layer: Layer<TInput, TOutput>,
): Layer<TInput, TOutput> {
  return async (input: TInput, context: LayerContext): Promise<TOutput | null> => {
    const startedAtMs = Date.now();
    try {
      if (context.abortSignal?.aborted && layerName !== 'fallback') {
        return null;
      }
      const result = await layer(input, context);
      if (layerName === 'backend' && !result && isGeoBackendConfigured()) {
        logGeoProviderFallback({
          stage: 'reverse',
          reason: 'backend_miss',
          correlationId: context.correlationId,
        });
      }
      context.logger?.info('locationKit.reverse.layer', {
        layer: layerName,
        hit: Boolean(result),
        layerLatencyMs: getLatencyMs(startedAtMs),
        chainLatencyMs: getLatencyMs(input.startedAtMs),
        correlationId: context.correlationId,
      });
      return result;
    } catch (error) {
      if (
        layerName === 'backend' ||
        layerName === 'yandex' ||
        layerName === 'osm' ||
        layerName === 'expo'
      ) {
        logReverseGeocodeStepFailed({
          correlationId: context.correlationId,
          step: layerName,
          message: sanitizeReverseGeocodeFailureMessage(error),
        });
      }
      context.logger?.warn('locationKit.reverse.layer_error', {
        layer: layerName,
        message: sanitizeReverseGeocodeFailureMessage(error),
        layerLatencyMs: getLatencyMs(startedAtMs),
        chainLatencyMs: getLatencyMs(input.startedAtMs),
        correlationId: context.correlationId,
      });
      return null;
    }
  };
}
