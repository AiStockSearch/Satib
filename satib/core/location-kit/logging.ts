import { uiLogInfo, uiLogWarn } from '@/core/logger';

const REVERSE_FAIL_MSG_MAX = 160;

/** Сообщение для логов шага reverse: без многострочного мусора, с ограничением длины. */
export function sanitizeReverseGeocodeFailureMessage(error: unknown): string {
  if (!(error instanceof Error)) return 'reverse_geocode_failed';
  const m = error.message.replace(/\s+/g, ' ').trim();
  if (m.length === 0) return 'reverse_geocode_failed';
  return m.length > REVERSE_FAIL_MSG_MAX ? `${m.slice(0, REVERSE_FAIL_MSG_MAX)}…` : m;
}

export function logReverseGeocodeStart(fields: { correlationId?: string; lat: number; lng: number }): void {
  uiLogInfo('locationKit.reverse.start', fields);
}

export function logReverseGeocodeOutcome(fields: {
  correlationId?: string;
  provider: 'backend' | 'yandex' | 'osm' | 'expo' | 'fallback' | 'local_heuristic';
  latencyMs: number;
  degraded?: boolean;
  labelLength?: number;
}): void {
  uiLogInfo('locationKit.reverse.outcome', fields);
}

export function logReverseGeocodeStepFailed(fields: {
  correlationId?: string;
  step: 'backend' | 'yandex' | 'osm' | 'expo';
  message: string;
}): void {
  uiLogWarn('locationKit.reverse.step_failed', fields);
}

const FORWARD_FAIL_MSG_MAX = 160;

export function sanitizeForwardGeocodeFailureMessage(error: unknown): string {
  if (!(error instanceof Error)) return 'forward_geocode_failed';
  const m = error.message.replace(/\s+/g, ' ').trim();
  if (m.length === 0) return 'forward_geocode_failed';
  return m.length > FORWARD_FAIL_MSG_MAX ? `${m.slice(0, FORWARD_FAIL_MSG_MAX)}…` : m;
}

export function logForwardGeocodeFailed(fields: { correlationId?: string; message: string }): void {
  uiLogWarn('locationKit.forward.step_failed', fields);
}

/** Backend geo reverse HTTP failure (4xx/5xx) — отдельное событие для дашбордов/алертов. */
export function logGeoReverseHttpError(fields: { status: number; correlationId?: string }): void {
  uiLogWarn('geo.reverse.http_error', fields);
}

/** Backend geo suggest HTTP failure (4xx/5xx). */
export function logGeoSuggestHttpError(fields: { status: number; correlationId?: string }): void {
  uiLogWarn('geo.suggest.http_error', fields);
}

/** Клиентский guard: запрос короче серверного минимума (см. RFC `geo/suggest`). */
export function logGeoSuggestShortQuery(fields: { queryLength: number; correlationId?: string }): void {
  uiLogInfo('geo.suggest.short_query', fields);
}

/** Цепочка ушла с primary backend на следующий провайдер (reverse/forward). */
export function logGeoProviderFallback(fields: {
  stage: 'reverse' | 'forward';
  reason: 'backend_miss' | 'backend_incomplete' | 'backend_empty_candidates';
  correlationId?: string;
  resolvedProvider?: string;
}): void {
  uiLogInfo('geo.provider.fallback', fields);
}
