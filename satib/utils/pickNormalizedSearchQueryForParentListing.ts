import type { FamousSearchQuery } from '@/core/datastore/types';
import type { NormalizedSearchQuery } from '@/utils/searchFilters';

function isNormalizedSearchQuery(q: FamousSearchQuery): q is NormalizedSearchQuery {
  if (typeof q !== 'object' || q === null) return false;
  const filters = (q as { filters?: unknown }).filters;
  return typeof filters === 'object' && filters !== null;
}

/**
 * LIST-M4: последний сохранённый объект фильтров, чья категория согласована с экраном родительской категории.
 * В payload сейчас хранятся подписи пути (`filters.category` / `categoryPath`), а не id — сопоставляем по `parentTitle` из маршрута.
 */
export function normalizedSearchMatchesParentListing(
  q: NormalizedSearchQuery,
  parentTitle: string
): boolean {
  const t = parentTitle.trim();
  if (t.length === 0) return false;
  const cat = (q.filters?.category ?? '').trim();
  const path = (q.categoryPath ?? '').trim();
  const query = (q.query ?? '').trim();
  return cat.includes(t) || path.includes(t) || query.includes(t);
}

export function pickNormalizedSearchQueryForParentListing(
  searchQueries: FamousSearchQuery[],
  parentTitle: string
): NormalizedSearchQuery | undefined {
  for (let i = searchQueries.length - 1; i >= 0; i -= 1) {
    const q = searchQueries[i];
    if (!isNormalizedSearchQuery(q)) continue;
    if (normalizedSearchMatchesParentListing(q, parentTitle)) return q;
  }
  return undefined;
}
