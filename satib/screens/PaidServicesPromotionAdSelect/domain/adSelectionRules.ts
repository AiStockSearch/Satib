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

export function isAdSelectable(status: AdvertisementStatus | string): boolean {
  return status === 'advertised' || status === 'moderation';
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
