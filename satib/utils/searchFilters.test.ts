import {
  countActiveFilterDimensions,
  getLastSearchFilterPayload,
  getInitialValuesFromSearchQueries,
  normalizeDiagonals,
  normalizeFilterPayload,
} from '@/utils/searchFilters';

const basePayload = {
  category: 'Моноблоки',
  location: 'Ташкент',
  price: { min: null as number | null, max: null as number | null },
  condition: 'any' as const,
  diagonal: ['21.5"'],
  processorManufacturers: ['cyrix'],
  processorModels: [] as string[],
  rating: { from: 0, to: 10 },
  exchangeEnabled: false,
  mapSource: 'list' as const,
  mapPoint: null,
};

describe('searchFilters', () => {
  it('getLastSearchFilterPayload returns last object with filters', () => {
    expect(getLastSearchFilterPayload([])).toBeNull();
    expect(getLastSearchFilterPayload(['x'])).toBeNull();
    expect(
      getLastSearchFilterPayload([
        { query: 'a', filters: { ...basePayload, condition: 'new' } },
      ])?.condition
    ).toBe('new');
  });

  it('countActiveFilterDimensions is zero when identical to baseline', () => {
    expect(countActiveFilterDimensions(basePayload, basePayload)).toBe(0);
  });

  it('countActiveFilterDimensions counts differing groups', () => {
    const changed = {
      ...basePayload,
      price: { min: 100, max: null },
      condition: 'used' as const,
    };
    expect(countActiveFilterDimensions(changed, basePayload)).toBe(2);
  });
  it('normalizeDiagonals accepts legacy string or array', () => {
    expect(normalizeDiagonals('21.5"')).toEqual(['21.5"']);
    expect(normalizeDiagonals(['24"', '27"'])).toEqual(['24"', '27"']);
    expect(normalizeDiagonals('')).toEqual([]);
  });

  it('normalizes mapPoint and clamps rating bounds', () => {
    const normalized = normalizeFilterPayload(
      {
        category: 'Моноблоки',
        location: 'Ташкент',
        rating: { from: -10, to: 99 },
        mapSource: 'webview',
        mapPoint: { lat: '55.76', lng: '37.62', address: 'Москва, центр' },
      },
      'Фильтры'
    );

    expect(normalized.filters.mapSource).toBe('webview');
    expect(normalized.filters.mapPoint).toEqual({
      lat: 55.76,
      lng: 37.62,
      address: 'Москва, центр',
    });
    expect(normalized.filters.rating).toEqual({ from: 0, to: 10 });
  });

  it('keeps dynamicAttributes when normalizing payload', () => {
    const normalized = normalizeFilterPayload(
      {
        category: 'Электроника',
        location: 'Ташкент',
        dynamicAttributes: { brand: 'samsung' },
      },
      'Популярные'
    );

    expect(normalized.filters.dynamicAttributes).toEqual({ brand: 'samsung' });
  });

  it('returns defaults for empty or legacy string query', () => {
    const defaults = {
      category: 'Моноблоки',
      location: 'Ташкент',
      locationSearchRegionSlug: '',
      locationCountryId: '',
      locationDistrictId: '',
      minPrice: '',
      maxPrice: '',
      condition: 'any' as const,
      diagonal: ['21.5"'],
      processorManufacturers: ['intel'],
      processorModels: [],
      ratingFrom: '0',
      ratingTo: '10',
      exchangeEnabled: false,
      mapSource: 'list' as const,
      mapLat: '',
      mapLng: '',
      mapAddress: '',
    };

    expect(getInitialValuesFromSearchQueries([], defaults)).toEqual(defaults);
    expect(getInitialValuesFromSearchQueries(['legacy'], defaults)).toEqual(defaults);
  });

  it('hydrates map fields from last saved query', () => {
    const defaults = {
      category: 'Моноблоки',
      location: 'Ташкент',
      locationSearchRegionSlug: '',
      locationCountryId: '',
      locationDistrictId: '',
      minPrice: '',
      maxPrice: '',
      condition: 'any' as const,
      diagonal: ['21.5"'],
      processorManufacturers: ['intel'],
      processorModels: [],
      ratingFrom: '0',
      ratingTo: '10',
      exchangeEnabled: false,
      mapSource: 'list' as const,
      mapLat: '',
      mapLng: '',
      mapAddress: '',
    };

    const restored = getInitialValuesFromSearchQueries(
      [
        {
          query: 'old',
          filters: {
            category: 'Ноутбуки',
            location: 'Самарканд',
            mapSource: 'webview',
            mapPoint: {
              lat: 39.6542,
              lng: 66.9597,
              address: 'Самарканд, Регистан',
            },
          },
        },
      ],
      defaults
    );

    expect(restored.category).toBe('Ноутбуки');
    expect(restored.location).toBe('Самарканд');
    expect(restored.mapSource).toBe('webview');
    expect(restored.mapLat).toBe('39.6542');
    expect(restored.mapLng).toBe('66.9597');
    expect(restored.mapAddress).toBe('Самарканд, Регистан');
    expect(restored.locationCountryId).toBe('uz');
    expect(restored.locationDistrictId).toBe('uz-samarkand');
  });

  it('preserves defaults.categoryPath when merging last saved query', () => {
    const path = [
      { id: 'c1', title: 'Электроника' },
      { id: 'c2', title: 'Телефоны' },
    ];
    const defaults = {
      category: 'Телефоны',
      categoryPath: path,
      location: 'Ташкент',
      locationSearchRegionSlug: '',
      locationCountryId: '',
      locationDistrictId: '',
      minPrice: '',
      maxPrice: '',
      condition: 'any' as const,
      diagonal: ['21.5"'],
      processorManufacturers: ['intel'],
      processorModels: [],
      ratingFrom: '0',
      ratingTo: '10',
      exchangeEnabled: false,
      mapSource: 'list' as const,
      mapLat: '',
      mapLng: '',
      mapAddress: '',
    };

    const restored = getInitialValuesFromSearchQueries(
      [
        {
          query: 'x',
          filters: {
            category: 'Ноутбуки',
            location: 'Самарканд',
            condition: 'any',
            diagonal: [],
            processorManufacturers: [],
            processorModels: [],
            rating: { from: 0, to: 10 },
            exchangeEnabled: false,
            mapSource: 'list',
            mapPoint: null,
            price: { min: null, max: null },
          },
        },
      ],
      defaults
    );

    expect(restored.categoryPath).toEqual(path);
  });
});
