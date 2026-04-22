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
  provider: 'yandex' | 'osm' | 'expo' | 'fallback' | 'local_heuristic';
  latencyMs: number;
  degraded?: boolean;
  labelLength?: number;
}): void {
  uiLogInfo('locationKit.reverse.outcome', fields);
}

export function logReverseGeocodeStepFailed(fields: {
  correlationId?: string;
  step: 'yandex' | 'osm' | 'expo';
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
