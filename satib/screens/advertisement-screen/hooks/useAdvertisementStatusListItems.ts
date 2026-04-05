import { useMemo } from 'react';

import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';

import type { AdvertisementStatusStatItem } from '@/components/Modal';
import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

export function useAdvertisementStatusListItems(i18n: Pick<I18n, '_'>, loadedItems: AdvertisementItemModel[]) {
  return useMemo<AdvertisementStatusStatItem[]>(() => {
    const byStatus = loadedItems.reduce(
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

    return [
      { id: 'all', label: i18n._(t`Все объявления`), count: byStatus.all },
      { id: 'active', label: i18n._(t`Активные`), count: byStatus.active },
      { id: 'unpublished', label: i18n._(t`Неопубликованные`), count: byStatus.unpublished },
      { id: 'moderation', label: i18n._(t`На модерации`), count: byStatus.moderation },
      { id: 'archive', label: i18n._(t`Архив`), count: byStatus.archive },
    ];
  }, [i18n, loadedItems]);
}
