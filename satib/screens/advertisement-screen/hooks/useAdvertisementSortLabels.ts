import { useMemo } from 'react';

import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';

import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';
import type { AdvertisementSortKey } from '@/types/advertisementScreen.types';

export function useAdvertisementSortLabels(i18n: Pick<I18n, '_'>, selectedSortKey: AdvertisementSortKey) {
  const filterLabel = useMemo(() => i18n._(t`Сортировать по`), [i18n]);

  const selectedSortLabel = useMemo(() => {
    switch (selectedSortKey) {
      case 'default':
        return i18n._(t`Релевантные`);
      case 'old':
        return i18n._(t`Старые`);
      case 'with-photo':
        return i18n._(t`С фото`);
      case 'new':
      default:
        return i18n._(t`Новые`);
    }
  }, [i18n, selectedSortKey]);

  const sortOptions = useMemo<SortSelectOption[]>(
    () => [
      { id: 'new', label: i18n._(t`Новые`) },
      { id: 'old', label: i18n._(t`Старые`) },
      { id: 'with-photo', label: i18n._(t`С фото`) },
      { id: 'reset', label: i18n._(t`Сбросить всё`) },
    ],
    [i18n],
  );

  return { filterLabel, selectedSortLabel, sortOptions };
}
