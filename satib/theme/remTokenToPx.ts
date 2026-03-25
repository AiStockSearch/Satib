/**
 * Polaris `rem` spacing → px for Restyle numeric spacing.
 * Non-numeric / empty input yields `0`. Strings without `rem` are still parsed by `parseFloat` (e.g. `"2"` → 32px).
 */
export function remTokenToPx(remStr: string): number {
  const raw = remStr.replace(/rem/g, '').trim();
  const n = parseFloat(raw);
  if (Number.isNaN(n)) return 0;
  return Math.round(n * 16);
}
