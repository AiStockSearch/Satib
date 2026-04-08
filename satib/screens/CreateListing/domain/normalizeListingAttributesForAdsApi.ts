/**
 * Черновик мастера хранит числовые характеристики (integer/decimal в схеме категории) как строки из TextInput.
 * POST/PATCH `/ads` ожидают JSON number (см. ATTRIBUTES_INVALID / TYPE_MISMATCH).
 */
export function normalizeListingAttributesForAdsApi(input: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(input ?? {})) {
    if (v === undefined) continue;
    if (typeof v === 'function') continue;
    if (Array.isArray(v)) {
      out[k] = v;
      continue;
    }
    if (typeof v === 'boolean') {
      out[k] = v;
      continue;
    }
    if (typeof v === 'number') {
      if (Number.isFinite(v)) out[k] = v;
      continue;
    }
    if (typeof v === 'string') {
      const t = v.trim();
      if (/^-?\d+$/.test(t)) {
        const n = Number(t);
        if (Number.isFinite(n)) out[k] = n;
        continue;
      }
      if (/^-?\d+\.\d+$/.test(t)) {
        const n = Number(t);
        if (Number.isFinite(n)) out[k] = n;
        continue;
      }
      out[k] = v;
      continue;
    }
    out[k] = v;
  }
  return out;
}
