import type { AdsSearchSortBy } from '@/api/ads';
import { HOME_SUBCATEGORIES_FEED_SORT_ID } from '@/components/Feature/sort';

/**
 * UI id из `SortingModal` → query `sortBy` для `/ads/search`.
 */
export function mapHomeSubcategoriesSortIdToPublicSort(
  sortId: string | null | undefined
): AdsSearchSortBy | undefined {
  if (sortId == null || sortId === '') return undefined;
  switch (sortId) {
    case HOME_SUBCATEGORIES_FEED_SORT_ID.DATE_DESC:
      return 'createdAt:desc';
    case HOME_SUBCATEGORIES_FEED_SORT_ID.DATE_ASC:
      return 'createdAt:asc';
    case HOME_SUBCATEGORIES_FEED_SORT_ID.PRICE_ASC:
      return 'price:asc';
    case HOME_SUBCATEGORIES_FEED_SORT_ID.PRICE_DESC:
      return 'price:desc';
    case HOME_SUBCATEGORIES_FEED_SORT_ID.POPULAR:
      return 'views:desc';
    default:
      return undefined;
  }
}
