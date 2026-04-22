import type { OsmForwardGeocodeHit } from './osmForward';

const FORWARD_HISTORY_TTL_MS = 60 * 60 * 1000;
const forwardHistory = new Map<string, { value: OsmForwardGeocodeHit; createdAtMs: number }>();

function normalizeQuery(query: string): string {
  return query.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function getForwardHistory(query: string, nowMs: number): OsmForwardGeocodeHit | null {
  const key = normalizeQuery(query);
  if (!key) return null;
  const cached = forwardHistory.get(key);
  if (!cached) return null;
  if (nowMs - cached.createdAtMs > FORWARD_HISTORY_TTL_MS) {
    forwardHistory.delete(key);
    return null;
  }
  return { ...cached.value };
}

export function setForwardHistory(query: string, value: OsmForwardGeocodeHit, nowMs: number): void {
  const key = normalizeQuery(query);
  if (!key) return;
  forwardHistory.set(key, { value: { ...value }, createdAtMs: nowMs });
}

export function clearForwardHistoryForTests(): void {
  forwardHistory.clear();
}
