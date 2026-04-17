import { useMemo } from 'react';

import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';

import type { AdvertisementStatusStatItem } from '@/components/Modal';
import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

import { MY_ADS_STATUS_MODAL_RESET_FILTERS_ID } from './myAds/advertisementMyAdsMapping';
import { countMyAdsStatusBuckets } from './advertisementStatusListCounts';

export function useAdvertisementStatusListItems(i18n: Pick<I18n, '_'>, loadedItems: AdvertisementItemModel[]) {
  return useMemo<AdvertisementStatusStatItem[]>(() => {
    const byStatus = countMyAdsStatusBuckets(loadedItems);

    const rows: AdvertisementStatusStatItem[] = [
      { id: 'all', label: i18n._(t`Все объявления`), count: byStatus.all, showCount: false },
      { id: 'active', label: i18n._(t`Активные`), count: byStatus.active, showCount: false },
      { id: 'draft', label: i18n._(t`Неопубликованные`), count: byStatus.draft, showCount: false },
      { id: 'moderation', label: i18n._(t`На модерации`), count: byStatus.moderation, showCount: false },
      { id: 'archive', label: i18n._(t`Архив`), count: byStatus.archive, showCount: false },
      { id: 'rejected', label: i18n._(t`Отклонённые`), count: byStatus.rejected, showCount: false },
      { id: 'blocked', label: i18n._(t`Заблокированные`), count: byStatus.blocked, showCount: false },
    ];

    if (byStatus.all === 0) {
      rows.push({
        id: MY_ADS_STATUS_MODAL_RESET_FILTERS_ID,
        label: i18n._(t`Сбросить`),
        count: 0,
        showCount: false,
      });
    }

    return rows;
  }, [i18n, loadedItems]);
}
