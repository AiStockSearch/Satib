import type { AdsCursorPaginationResponseDto } from '@/api/ads/ads.types';

export type SubcategoryAdsPresenceQueryLike = {
  data?: AdsCursorPaginationResponseDto;
  isError: boolean;
  isLoading: boolean;
};

/**
 * Скрывает подкатегории без объявлений (после `getAds({ categoryId, limit: 1 })`).
 * При ошибке запроса по элементу строка остаётся (не прячем весь список).
 */
export function filterHomeSubcategoryItemsByAdsPresence<T extends { id: string }>(
  items: T[],
  presenceQueries: SubcategoryAdsPresenceQueryLike[]
): T[] {
  if (items.length === 0) return [];
  if (presenceQueries.length !== items.length) return items;
  if (presenceQueries.some((q) => q.isLoading)) return [];
  return items.filter((_, index) => {
    const q = presenceQueries[index];
    if (!q || q.isError) return true;
    return (q.data?.data?.length ?? 0) > 0;
  });
}

export function isHomeSubcategoriesAdsPresenceLoading(
  itemsLength: number,
  presenceQueries: Pick<SubcategoryAdsPresenceQueryLike, 'isLoading'>[]
): boolean {
  return itemsLength > 0 && presenceQueries.some((q) => q.isLoading);
}
