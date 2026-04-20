type SearchParamValue = string | number | boolean;

function isSearchParamValue(value: unknown): value is SearchParamValue {
  if (typeof value === 'string') return value.trim().length > 0;
  if (typeof value === 'number') return Number.isFinite(value);
  return typeof value === 'boolean';
}

export function mapDynamicAttributesToSearchParams(
  attrs: Record<string, unknown>
): Record<string, SearchParamValue> {
  const out: Record<string, SearchParamValue> = {};

  for (const [rawKey, rawValue] of Object.entries(attrs)) {
    const key = rawKey.trim();
    if (key.length === 0 || !isSearchParamValue(rawValue)) continue;

    out[key] = typeof rawValue === 'string' ? rawValue.trim() : rawValue;
  }

  return out;
}
