import { normalizeMapSearchQuery } from '@/core/maps/fabric/geocoding.port';

const MAX_QUERY_LEN = 512;

export type ValidateAddressSearchQueryResult =
  | { ok: true; normalized: string }
  | { ok: false; errorKey: 'empty' | 'too_long' };

export function validateAddressSearchQuery(raw: string): ValidateAddressSearchQueryResult {
  const normalized = normalizeMapSearchQuery(raw);
  if (!normalized) return { ok: false, errorKey: 'empty' };
  if (normalized.length > MAX_QUERY_LEN) return { ok: false, errorKey: 'too_long' };
  return { ok: true, normalized };
}
