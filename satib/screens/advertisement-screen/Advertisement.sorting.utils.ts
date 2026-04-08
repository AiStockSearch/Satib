import type { AdvertisementItemModel, AdvertisementSortKey } from '@/types/advertisementScreen.types';

function toTimestamp(value?: string): number {
  if (!value) return Number.NaN;
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? Number.NaN : parsed;
}

function hasAtLeastOneSortableDate(items: AdvertisementItemModel[]): boolean {
  return items.some((item) => Number.isFinite(toTimestamp(item.createdAt)));
}

function byIdAsc(a: AdvertisementItemModel, b: AdvertisementItemModel): number {
  return a.id.localeCompare(b.id);
}

function byIdDesc(a: AdvertisementItemModel, b: AdvertisementItemModel): number {
  return b.id.localeCompare(a.id);
}

/**
 * Клиентская сортировка списка «Мои объявления» по выбранному ключу (после загрузки страницы).
 *
 * - `default` — порядок от API без перестановки.
 * - `new` / `old` — по `createdAt` (элементы без даты остаются в хвосте с `-Infinity` / `+Infinity`).
 * - `positive` / `negative` — по `score`, при равенстве — стабильный tie-break по `id`.
 * - `with-photo` — сначала объявления с фото (`hasPhoto` / `thumbnailUrl` / `photoUrls`).
 *
 * Пример:
 * ```ts
 * sortAdvertisements(items, 'new');
 * ```
 */
export function sortAdvertisements(
  items: AdvertisementItemModel[],
  sortKey: AdvertisementSortKey,
): AdvertisementItemModel[] {
  const copy = [...items];

  switch (sortKey) {
    case 'default':
      return copy;
    case 'new': {
      if (!hasAtLeastOneSortableDate(copy)) return copy;
      return copy.sort((a, b) => {
        const left = toTimestamp(a.createdAt);
        const right = toTimestamp(b.createdAt);
        const leftSafe = Number.isFinite(left) ? left : Number.NEGATIVE_INFINITY;
        const rightSafe = Number.isFinite(right) ? right : Number.NEGATIVE_INFINITY;
        return rightSafe - leftSafe;
      });
    }
    case 'old': {
      if (!hasAtLeastOneSortableDate(copy)) return copy;
      return copy.sort((a, b) => {
        const left = toTimestamp(a.createdAt);
        const right = toTimestamp(b.createdAt);
        const leftSafe = Number.isFinite(left) ? left : Number.POSITIVE_INFINITY;
        const rightSafe = Number.isFinite(right) ? right : Number.POSITIVE_INFINITY;
        return leftSafe - rightSafe;
      });
    }
    case 'positive':
      return copy.sort((a, b) => {
        const left = typeof a.score === 'number' ? a.score : Number.NEGATIVE_INFINITY;
        const right = typeof b.score === 'number' ? b.score : Number.NEGATIVE_INFINITY;
        if (right === left) return byIdAsc(a, b);
        return right - left;
      });
    case 'negative':
      return copy.sort((a, b) => {
        const left = typeof a.score === 'number' ? a.score : Number.POSITIVE_INFINITY;
        const right = typeof b.score === 'number' ? b.score : Number.POSITIVE_INFINITY;
        if (right === left) return byIdDesc(a, b);
        return left - right;
      });
    case 'with-photo':
      return copy.sort((a, b) => {
        // Backend отдает `photos[]`, но UI-модель может заполняться не полностью:
        // приоритет: `hasPhoto`, затем `thumbnailUrl`, затем `photoUrls.length`.
        const aHasPhoto = Boolean(a.hasPhoto ?? a.thumbnailUrl ?? a.photoUrls?.length);
        const bHasPhoto = Boolean(b.hasPhoto ?? b.thumbnailUrl ?? b.photoUrls?.length);

        const left = aHasPhoto ? 1 : 0;
        const right = bHasPhoto ? 1 : 0;
        if (right === left) return byIdAsc(a, b);
        return right - left;
      });
    default:
      return copy;
  }
}
