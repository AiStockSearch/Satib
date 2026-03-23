export const PRICE_MAX_LIMIT = 1_000_000_000;
export const PRICE_STEP = 1_000;
export const PRICE_MIN_GAP = PRICE_STEP;

export function clampNumber(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function parsePrice(value: string, fallback: number): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return clampNumber(parsed, 0, PRICE_MAX_LIMIT);
}

export function valueToPercent(value: number): number {
  return (value / PRICE_MAX_LIMIT) * 100;
}

export function percentToValue(percent: number): number {
  const raw = (percent / 100) * PRICE_MAX_LIMIT;
  return Math.round(raw / PRICE_STEP) * PRICE_STEP;
}
