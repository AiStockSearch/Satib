import type { LocationAddressParts, ResolveAddressFromLatLngOptions } from '../../types';

export type LayerContext = Readonly<{
  abortSignal?: AbortSignal;
  correlationId?: string;
  userId?: string;
  logger?: {
    info: (event: string, payload?: Record<string, unknown>) => void;
    warn: (event: string, payload?: Record<string, unknown>) => void;
  };
}>;

export type Layer<TInput, TOutput> = (input: TInput, context: LayerContext) => Promise<TOutput | null>;

export type ReverseGeocodeLayerInput = Readonly<{
  lat: number;
  lng: number;
  acceptLanguage: string;
  pointLabel: string;
  startedAtMs: number;
  options?: ResolveAddressFromLatLngOptions;
}>;

export type ReverseGeocodeLayer = Layer<ReverseGeocodeLayerInput, LocationAddressParts>;
