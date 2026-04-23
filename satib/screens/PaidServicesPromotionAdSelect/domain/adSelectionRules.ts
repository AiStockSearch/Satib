import type { AdvertisementStatus } from '@/types/advertisementScreen.types';

type AdSelectionItemLike = {
  id: string;
  status: AdvertisementStatus | 'archived' | 'deleted' | (string & {});
};

export function filterVisibleAds<T extends AdSelectionItemLike>(items: T[]): T[] {
  return items.filter(
    (item) => item.status !== 'withdrawn' && item.status !== 'archived' && item.status !== 'deleted'
  );
}

/** ADR-PUX-3 / RFC: опубликованные объявления можно продвигать; модерация и прочие — нет. */
export function isAdSelectable(status: AdvertisementStatus | string): boolean {
  return status === 'active' || status === 'advertised';
}

/** Client guard перед promote: только id со статусом из {@link isAdSelectable}. */
export function filterSelectedAdIdsForPromotionApi<T extends AdSelectionItemLike>(
  catalogItems: T[],
  selectedAdIds: string[],
): string[] {
  const statusById = new Map(catalogItems.map((i) => [i.id, i.status]));
  return selectedAdIds.filter((id) => {
    const st = statusById.get(id);
    return st !== undefined && isAdSelectable(st);
  });
}

export function toggleAllSelectableOnPage<T extends AdSelectionItemLike>(
  pageItems: T[],
  selectedIds: string[]
): string[] {
  const uniqueSelectedIds = Array.from(new Set(selectedIds));
  const selectableIds = pageItems
    .filter((item) => isAdSelectable(item.status))
    .map((item) => item.id);
  const selectedSet = new Set(uniqueSelectedIds);

  if (selectableIds.length === 0) {
    return uniqueSelectedIds;
  }

  const areAllSelectableIdsSelected = selectableIds.every((id) => selectedSet.has(id));

  if (areAllSelectableIdsSelected) {
    return Array.from(new Set(uniqueSelectedIds.filter((id) => !selectableIds.includes(id))));
  }

  selectableIds.forEach((id) => selectedSet.add(id));
  return Array.from(selectedSet);
}
