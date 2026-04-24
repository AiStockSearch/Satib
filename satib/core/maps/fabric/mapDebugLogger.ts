import { uiLogError, uiLogInfo, uiLogWarn } from '@/core/logger';

export type MapDebugLevel = 'info' | 'warn' | 'error';

export type MapDebugPayload = {
  screen?: string;
  engineKind?: string;
  markerKind?: 'single' | 'cluster' | 'picker' | 'unknown';
  markerId?: string | null;
  clusterId?: string | null;
  selectedPinId?: string | null;
  boundsHash?: string | null;
  reason?: string | null;
  [key: string]: unknown;
};

function toEventName(event: string): string {
  return event.startsWith('map.debug.') ? event : `map.debug.${event}`;
}

export function mapDebug(level: MapDebugLevel, event: string, payload: MapDebugPayload = {}): void {
  const normalizedEvent = toEventName(event);
  if (level === 'warn') {
    uiLogWarn(normalizedEvent, payload);
    return;
  }
  if (level === 'error') {
    uiLogError(normalizedEvent, payload);
    return;
  }
  uiLogInfo(normalizedEvent, payload);
}

export function mapDebugInfo(event: string, payload: MapDebugPayload = {}): void {
  mapDebug('info', event, payload);
}

export function mapDebugWarn(event: string, payload: MapDebugPayload = {}): void {
  mapDebug('warn', event, payload);
}

export function mapDebugError(event: string, payload: MapDebugPayload = {}): void {
  mapDebug('error', event, payload);
}
