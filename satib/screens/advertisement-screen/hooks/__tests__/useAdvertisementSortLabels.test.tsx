/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { renderHook } from '@testing-library/react-native';
import { useLingui } from '@lingui/react';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { AdvertisementSortKey } from '@/types/advertisementScreen.types';

import { useAdvertisementSortLabels } from '../useAdvertisementSortLabels';

function wrapper({ children }: { children: React.ReactNode }) {
  return <LinguiProvider>{children}</LinguiProvider>;
}

function useSortLabelsProbe(sortKey: AdvertisementSortKey) {
  const { i18n } = useLingui();
  return useAdvertisementSortLabels(i18n, sortKey);
}

describe('useAdvertisementSortLabels', () => {
  it('returns filter label for sort modal header', () => {
    const { result } = renderHook(() => useSortLabelsProbe('new'), { wrapper });
    expect(result.current.filterLabel).toBe('Сортировать по');
  });

  it.each([
    ['default', 'Новые'],
    ['new', 'Новые'],
    ['old', 'Старые'],
    ['with-photo', 'С фото'],
    ['positive', 'Рейтинг по убыванию'],
    ['negative', 'Рейтинг по возрастанию'],
  ] as const)('selectedSortLabel for %s → %s', (key, expectedLabel) => {
    const { result } = renderHook(() => useSortLabelsProbe(key as AdvertisementSortKey), { wrapper });
    expect(result.current.selectedSortLabel).toBe(expectedLabel);
  });

  it('exposes modal options in fixed order', () => {
    const { result } = renderHook(() => useSortLabelsProbe('new'), { wrapper });
    expect(result.current.sortOptions.map((o) => o.id)).toEqual([
      'new',
      'old',
      'with-photo',
      'positive',
      'negative',
      'reset',
    ]);
    expect(result.current.sortOptions.map((o) => o.label)).toEqual([
      'Новые',
      'Старые',
      'С фото',
      'Рейтинг по убыванию',
      'Рейтинг по возрастанию',
      'Сбросить',
    ]);
  });
});
