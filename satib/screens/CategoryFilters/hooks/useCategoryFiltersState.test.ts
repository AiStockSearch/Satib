import {
  categoryFiltersStateReducer,
  createCategoryFiltersState,
} from '@/screens/CategoryFilters/hooks/useCategoryFiltersState';

const initialValues = {
  category: 'Моноблоки',
  location: 'Ташкент',
  minPrice: '',
  maxPrice: '',
  condition: 'any' as const,
  diagonal: ['21.5"'],
  processorManufacturers: ['cyrix'],
  processorModels: [],
  ratingFrom: '0',
  ratingTo: '10',
  exchangeEnabled: false,
  mapSource: 'list' as const,
  mapLat: '',
  mapLng: '',
  mapAddress: '',
};

describe('useCategoryFiltersState reducer', () => {
  it('patches partial state updates', () => {
    const state = createCategoryFiltersState(initialValues);
    const next = categoryFiltersStateReducer(state, {
      type: 'patch',
      payload: { selectedCategory: 'Ноутбуки', exchangeEnabled: true },
    });

    expect(next.selectedCategory).toBe('Ноутбуки');
    expect(next.exchangeEnabled).toBe(true);
    expect(next.selectedLocation).toBe('Ташкент');
  });

  it('resets to initial values', () => {
    const state = createCategoryFiltersState(initialValues);
    const modified = categoryFiltersStateReducer(state, {
      type: 'patch',
      payload: { minPrice: '100', mapAddress: 'Самарканд' },
    });
    const reset = categoryFiltersStateReducer(modified, {
      type: 'reset',
      payload: initialValues,
    });

    expect(reset.minPrice).toBe('');
    expect(reset.mapAddress).toBe('');
    expect(reset.selectedCategory).toBe('Моноблоки');
  });

  it('applies picked map payload', () => {
    const state = createCategoryFiltersState(initialValues);
    const next = categoryFiltersStateReducer(state, {
      type: 'applyPickedMap',
      payload: {
        lat: 55.7558,
        lng: 37.6173,
        address: 'Москва, центр',
        source: 'yandex',
        fallbackLocation: 'Ташкент',
      },
    });

    expect(next.mapSource).toBe('yandex');
    expect(next.mapLat).toBe('55.7558');
    expect(next.mapLng).toBe('37.6173');
    expect(next.mapAddress).toBe('Москва, центр');
    expect(next.selectedLocation).toBe('Москва, центр');
  });
});
