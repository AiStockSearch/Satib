import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

/** Счётчики для строк модалки «Статусы объявлений» (маппинг `withdrawn` → archive, `inactive` → unpublished). */
export type MyAdsStatusBucketCounts = {
  all: number;
  active: number;
  unpublished: number;
  moderation: number;
  archive: number;
};

export function countMyAdsStatusBuckets(loadedItems: AdvertisementItemModel[]): MyAdsStatusBucketCounts {
  return loadedItems.reduce<MyAdsStatusBucketCounts>(
    (acc, x) => {
      acc.all += 1;
      if (x.status === 'active' || x.status === 'advertised') acc.active += 1;
      else if (x.status === 'moderation') acc.moderation += 1;
      else if (x.status === 'withdrawn') acc.archive += 1;
      else if (x.status === 'inactive') acc.unpublished += 1;
      return acc;
    },
    { all: 0, active: 0, unpublished: 0, moderation: 0, archive: 0 },
  );
}
