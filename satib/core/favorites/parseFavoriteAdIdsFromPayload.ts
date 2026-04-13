/** Из payload пуша / события — список id объявлений для reconcile. */
export function parseFavoriteAdIdsFromPayload(payload: Record<string, unknown> | undefined): string[] | undefined {
  if (!payload) return undefined;
  const adId = payload.adId;
  if (typeof adId === 'string' && adId.trim()) return [adId.trim()];
  const raw = payload.adIds;
  if (!Array.isArray(raw)) return undefined;
  const ids = raw
    .filter((x): x is string => typeof x === 'string')
    .map((s) => s.trim())
    .filter(Boolean);
  return ids.length ? ids : undefined;
}
