import {
  categoryFiltersStateReducer,
  createCategoryFiltersState,
} from '@/screens/CategoryFilters/hooks/useCategoryFiltersState';

const initialValues = {
  category: 'Моноблоки',
  location: 'Ташкент',
  locationSearchRegionSlug: '',
  locationCountryId: '',
  locationDistrictId: '',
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
  dynamicAttributes: {},
};

describe('useCategoryFiltersState reducer', () => {
  it('patches partial state updates', () => {
    const state = createCategoryFiltersState(initialValues);
    const next = categoryFiltersStateReducer(state, {
      type: 'patch',
      payload: { categoryLegacyDisplay: 'Ноутбуки', exchangeEnabled: true },
    });

    expect(next.categoryLegacyDisplay).toBe('Ноутбуки');
    expect(next.exchangeEnabled).toBe(true);
    expect(next.selectedLocation).toBe('Ташкент');
  });

  it('updates dynamicAttributes via patch', () => {
    const state = createCategoryFiltersState(initialValues);
    const next = categoryFiltersStateReducer(state, {
      type: 'patch',
      payload: { dynamicAttributes: { rooms: '2' } },
    });

    expect(next.dynamicAttributes).toEqual({ rooms: '2' });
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
    expect(reset.categoryLegacyDisplay).toBe('Моноблоки');
    expect(reset.categoryPath).toEqual([]);
  });

  it('applies picked map payload', () => {
    const state = createCategoryFiltersState(initialValues);
    const next = categoryFiltersStateReducer(state, {
      type: 'applyPickedMap',
      payload: {
        lat: 55.7558,
        lng: 37.6173,
        address: 'Москва, центр',
        source: 'webview',
        fallbackLocation: 'Ташкент',
      },
    });

    expect(next.mapSource).toBe('webview');
    expect(next.mapLat).toBe('55.7558');
    expect(next.mapLng).toBe('37.6173');
    expect(next.mapAddress).toBe('Москва, центр');
    expect(next.selectedLocation).toBe('Москва, центр');
    expect(next.locationCountryId).toBe('');
    expect(next.locationDistrictId).toBe('');
    expect(next.locationSearchRegionSlug).toBe('');
  });
});
