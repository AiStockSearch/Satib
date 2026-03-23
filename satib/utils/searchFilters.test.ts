import {
  getInitialValuesFromSearchQueries,
  normalizeDiagonals,
  normalizeFilterPayload,
} from '@/utils/searchFilters';

describe('searchFilters', () => {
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
        mapSource: 'yandex',
        mapPoint: { lat: '41.31', lng: '69.24', address: 'Ташкент, центр' },
      },
      'Фильтры'
    );

    expect(normalized.filters.mapSource).toBe('yandex');
    expect(normalized.filters.mapPoint).toEqual({
      lat: 41.31,
      lng: 69.24,
      address: 'Ташкент, центр',
    });
    expect(normalized.filters.rating).toEqual({ from: 0, to: 10 });
  });

  it('returns defaults for empty or legacy string query', () => {
    const defaults = {
      category: 'Моноблоки',
      location: 'Ташкент',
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
  });
});
