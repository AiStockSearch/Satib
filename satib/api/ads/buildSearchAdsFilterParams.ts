import type { NormalizedSearchQuery } from '@/utils/searchFilters';

import type { GetAdsParams } from './adsApi';

/** Подмножество `GetAdsParams` без пагинации/категории — то, что маппится из сохранённого поиска. */
export type SearchAdsFilterParams = Pick<
  GetAdsParams,
  | 'minPrice'
  | 'maxPrice'
  | 'location'
  | 'condition'
  | 'exchangeOnly'
  | 'ratingFrom'
  | 'ratingTo'
  | 'lat'
  | 'lng'
  | 'radiusKm'
>;

/**
 * Детерминированный ключ для React Query: одинаковые фильтры → одинаковая строка.
 */
export function stableSearchAdsFilterKey(params: SearchAdsFilterParams | undefined): string {
  if (params == null || Object.keys(params).length === 0) return 'none';
  const keys = Object.keys(params).sort() as (keyof SearchAdsFilterParams)[];
  const sorted: Record<string, string | number | boolean> = {};
  for (const k of keys) {
    const v = params[k];
    if (v !== undefined) sorted[k] = v as string | number | boolean;
  }
  return JSON.stringify(sorted);
}

/**
 * Маппинг `NormalizedSearchQuery` → query-поля публичной ленты (без categoryId/cursor/limit/sort).
 */
export function buildSearchAdsFilterParamsFromNormalizedQuery(
  normalized: NormalizedSearchQuery | null | undefined
): SearchAdsFilterParams {
  if (normalized == null) return {};
  const f = normalized.filters;
  const out: SearchAdsFilterParams = {};
  if (f.price.min != null && Number.isFinite(f.price.min)) out.minPrice = f.price.min;
  if (f.price.max != null && Number.isFinite(f.price.max)) out.maxPrice = f.price.max;
  const loc = (f.location ?? '').trim() || (normalized.location ?? '').trim();
  if (loc.length > 0) out.location = loc;
  if (f.condition != null && f.condition !== 'any') out.condition = f.condition;
  if (f.exchangeEnabled === true) out.exchangeOnly = true;
  const rFrom = typeof f.rating?.from === 'number' && Number.isFinite(f.rating.from) ? f.rating.from : undefined;
  const rTo = typeof f.rating?.to === 'number' && Number.isFinite(f.rating.to) ? f.rating.to : undefined;
  const isFullRatingRange = (rFrom === undefined || rFrom === 0) && (rTo === undefined || rTo === 10);
  if (!isFullRatingRange) {
    if (rFrom !== undefined) out.ratingFrom = rFrom;
    if (rTo !== undefined) out.ratingTo = rTo;
  }
  if (f.mapPoint != null) {
    out.lat = f.mapPoint.lat;
    out.lng = f.mapPoint.lng;
  }
  return out;
}
