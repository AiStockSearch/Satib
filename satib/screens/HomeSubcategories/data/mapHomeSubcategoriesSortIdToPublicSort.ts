import type { PublicAdsListSort } from '@/api/ads';

import { HOME_SUBCATEGORIES_SORT_MODAL_POPULAR_ID } from '../HomeSubcategories.constants';

/**
 * UI id из `SortingModal` → query `sort` для публичных лент (`searchAds` / `getAds`).
 * «Популярные» → `views_desc` (см. `memory-bank/backend-handoff-search-ads-query-2026-04-10.md` §3, spike HSS-0).
 * Ценовые режимы — только после расширения `PublicAdsListSort` и whitelist на API.
 */
export function mapHomeSubcategoriesSortIdToPublicSort(
  sortId: string | null | undefined
): PublicAdsListSort | undefined {
  if (sortId == null || sortId === '') return undefined;
  switch (sortId) {
    case 'date_desc':
      return 'date_desc';
    case 'date_asc':
      return 'date_asc';
    case HOME_SUBCATEGORIES_SORT_MODAL_POPULAR_ID:
      return 'views_desc';
    default:
      return undefined;
  }
}
