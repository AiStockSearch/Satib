import { useMemo } from 'react';

import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';

import type { SortChoiceOption } from '@/components/Feature/sort';
import type { AdvertisementSortKey } from '@/types/advertisementScreen.types';

export function useAdvertisementSortLabels(
  i18n: Pick<I18n, '_' | 'locale'>,
  selectedSortKey: AdvertisementSortKey
) {
  const filterLabel = useMemo(() => i18n._(t`Сортировать по`), [i18n, i18n.locale]);

  const selectedSortLabel = useMemo(() => {
    switch (selectedSortKey) {
      case 'default':
      case 'new':
        return i18n._(t`Новые`);
      case 'old':
        return i18n._(t`Старые`);
      case 'with-photo':
        return 'С фото';
      case 'positive':
        return i18n._(t`Рейтинг по убыванию`);
      case 'negative':
        return i18n._(t`Рейтинг по возрастанию`);
      default:
        return i18n._(t`Новые`);
    }
  }, [i18n, i18n.locale, selectedSortKey]);

  const sortOptions = useMemo<SortChoiceOption[]>(
    () => [
      { id: 'new', label: i18n._(t`Новые`) },
      { id: 'old', label: i18n._(t`Старые`) },
      { id: 'with-photo', label: 'С фото' },
      { id: 'positive', label: i18n._(t`Рейтинг по убыванию`) },
      { id: 'negative', label: i18n._(t`Рейтинг по возрастанию`) },
      { id: 'reset', label: i18n._(t`Сбросить`) },
    ],
    [i18n, i18n.locale],
  );

  return { filterLabel, selectedSortLabel, sortOptions };
}
