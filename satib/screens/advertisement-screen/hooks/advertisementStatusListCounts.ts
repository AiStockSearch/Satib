import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

/** Счётчики для строк модалки «Статусы объявлений» (маппинг `withdrawn` → archive, `inactive` → unpublished). */
export type MyAdsStatusBucketCounts = {
  all: number;
  active: number;
  draft: number;
  moderation: number;
  archive: number;
  rejected: number;
  blocked: number;
};

export function countMyAdsStatusBuckets(loadedItems: AdvertisementItemModel[]): MyAdsStatusBucketCounts {
  return loadedItems.reduce<MyAdsStatusBucketCounts>(
    (acc, x) => {
      acc.all += 1;
      if (x.backendStatus === 'ACTIVE') acc.active += 1;
      else if (x.backendStatus === 'DRAFT') acc.draft += 1;
      else if (x.backendStatus === 'PENDING_MODERATION') acc.moderation += 1;
      else if (x.backendStatus === 'ARCHIVED') acc.archive += 1;
      else if (x.backendStatus === 'REJECTED') acc.rejected += 1;
      else if (x.backendStatus === 'BLOCKED') acc.blocked += 1;
      return acc;
    },
    { all: 0, active: 0, draft: 0, moderation: 0, archive: 0, rejected: 0, blocked: 0 },
  );
}
