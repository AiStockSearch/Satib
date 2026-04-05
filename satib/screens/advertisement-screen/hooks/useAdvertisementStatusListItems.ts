import { useMemo } from 'react';

import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';

import type { AdvertisementStatusStatItem } from '@/components/Modal';
import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

import { countMyAdsStatusBuckets } from './advertisementStatusListCounts';

export function useAdvertisementStatusListItems(i18n: Pick<I18n, '_'>, loadedItems: AdvertisementItemModel[]) {
  return useMemo<AdvertisementStatusStatItem[]>(() => {
    const byStatus = countMyAdsStatusBuckets(loadedItems);

    return [
      { id: 'all', label: i18n._(t`Все объявления`), count: byStatus.all },
      { id: 'active', label: i18n._(t`Активные`), count: byStatus.active },
      { id: 'unpublished', label: i18n._(t`Неопубликованные`), count: byStatus.unpublished },
      { id: 'moderation', label: i18n._(t`На модерации`), count: byStatus.moderation },
      { id: 'archive', label: i18n._(t`Архив`), count: byStatus.archive },
    ];
  }, [i18n, loadedItems]);
}
