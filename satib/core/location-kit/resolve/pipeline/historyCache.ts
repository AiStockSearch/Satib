import type { LocationAddressParts } from '../../types';

const HISTORY_TTL_MS = 60 * 60 * 1000;

type Entry = {
  value: LocationAddressParts;
  createdAtMs: number;
};

const reverseHistoryCache = new Map<string, Entry>();

function toKey(lat: number, lng: number): string {
  return `${lat.toFixed(6)}:${lng.toFixed(6)}`;
}

export function getReverseHistory(lat: number, lng: number, nowMs: number): LocationAddressParts | null {
  const cached = reverseHistoryCache.get(toKey(lat, lng));
  if (!cached) return null;
  if (nowMs - cached.createdAtMs > HISTORY_TTL_MS) {
    reverseHistoryCache.delete(toKey(lat, lng));
    return null;
  }
  return { ...cached.value };
}

export function setReverseHistory(lat: number, lng: number, value: LocationAddressParts, nowMs: number): void {
  reverseHistoryCache.set(toKey(lat, lng), {
    value: { ...value },
    createdAtMs: nowMs,
  });
}

export function clearReverseHistoryForTests(): void {
  reverseHistoryCache.clear();
}
