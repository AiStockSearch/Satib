const NUMERIC_STRING_ATTRIBUTE_KEYS = new Set<string>([
  'capacity_kg',
  'shutter_count',
  'plant_type',
  'size',
  'features',
]);

export function isNumericStringAttributeKey(code: string | null | undefined): boolean {
  const key = String(code ?? '').trim();
  if (!key) return false;
  return NUMERIC_STRING_ATTRIBUTE_KEYS.has(key);
}

/**
 * Черновик хранит числовые характеристики как строки из TextInput.
 * На API отправляем смешанно:
 * - integer/decimal значения -> number;
 * - известные backend-исключения -> string.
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
      if (isNumericStringAttributeKey(k)) {
        out[k] = t;
        continue;
      }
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
