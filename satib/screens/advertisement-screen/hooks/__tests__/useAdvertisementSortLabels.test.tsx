/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { renderHook } from '@testing-library/react-native';
import { useLingui } from '@lingui/react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { AdvertisementSortKey } from '@/types/advertisementScreen.types';
import { AdvertisementSortModalConnected } from '@/components/Modal/AdvertisementSortModal/AdvertisementSortModal.connected';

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
    ['with-photo', 'С просмотрами'],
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
    ]);
    expect(result.current.sortOptions.map((o) => o.label)).toEqual([
      'Новые',
      'Старые',
      'С просмотрами',
      'Рейтинг по убыванию',
      'Рейтинг по возрастанию',
    ]);
  });
});

const mockSortingModalSpy = jest.fn();

jest.mock('@/components/Modal/SortingModal/SortingModal.connected', () => ({
  SortingModalConnected: (props: unknown) => {
    mockSortingModalSpy(props);
    return null;
  },
}));

describe('AdvertisementSortModalConnected', () => {
  beforeEach(() => {
    mockSortingModalSpy.mockClear();
  });

  it('orders known option ids and keeps reset in final row', () => {
    const options = [
      { id: 'reset', label: 'Сбросить' },
      { id: 'popular', label: 'Популярные' },
      { id: 'old', label: 'Старые' },
      { id: 'price-desc', label: 'Дорогие' },
      { id: 'new', label: 'Новые' },
      { id: 'price-asc', label: 'Дешевые' },
      { id: 'with-photo', label: 'С фото' },
    ];

    render(
      <LinguiProvider>
        <AdvertisementSortModalConnected
          visible
          options={options}
          selectedId="old"
          onSelect={jest.fn()}
          onClose={jest.fn()}
        />
      </LinguiProvider>,
    );

    const props = mockSortingModalSpy.mock.calls.at(-1)?.[0] as { options: Array<{ id: string }> };
    expect(props.options.map((option) => option.id)).toEqual([
      'new',
      'old',
      'price-asc',
      'price-desc',
      'popular',
      'with-photo',
      'reset',
    ]);
  });
});
