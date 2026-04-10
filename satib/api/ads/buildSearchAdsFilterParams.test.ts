import type { NormalizedSearchQuery } from '@/utils/searchFilters';

import { buildCursorAdsQueryParams } from './adsApi';
import {
  buildSearchAdsFilterParamsFromNormalizedQuery,
  stableSearchAdsFilterKey,
} from './buildSearchAdsFilterParams';

function defaultFilters(): NormalizedSearchQuery['filters'] {
  return {
    category: '',
    location: '',
    price: { min: null, max: null },
    condition: 'any',
    diagonal: [],
    processorManufacturers: [],
    processorModels: [],
    rating: { from: 0, to: 10 },
    exchangeEnabled: false,
    mapSource: 'list',
    mapPoint: null,
  };
}

function baseNormalized(over: Partial<NormalizedSearchQuery> = {}): NormalizedSearchQuery {
  const { filters: overFilters, ...rest } = over;
  return {
    query: '',
    categoryPath: '',
    location: '',
    sortLabel: '',
    emailEnabled: false,
    filters: { ...defaultFilters(), ...overFilters },
    ...rest,
  };
}

describe('buildSearchAdsFilterParamsFromNormalizedQuery', () => {
  it('returns empty for null/undefined', () => {
    expect(buildSearchAdsFilterParamsFromNormalizedQuery(null)).toEqual({});
    expect(buildSearchAdsFilterParamsFromNormalizedQuery(undefined)).toEqual({});
  });

  it('maps price, location, condition, exchange, rating, mapPoint', () => {
    const n = baseNormalized({
      location: 'Fallback city',
      filters: {
        ...baseNormalized().filters,
        location: '  Tashkent  ',
        price: { min: 10, max: 99 },
        condition: 'new',
        exchangeEnabled: true,
        rating: { from: 3, to: 7 },
        mapPoint: { lat: 41.2, lng: 69.3, address: 'A' },
      },
    });
    expect(buildSearchAdsFilterParamsFromNormalizedQuery(n)).toEqual({
      minPrice: 10,
      maxPrice: 99,
      location: 'Tashkent',
      condition: 'new',
      exchangeOnly: true,
      ratingFrom: 3,
      ratingTo: 7,
      lat: 41.2,
      lng: 69.3,
    });
  });

  it('uses normalized.location when filters.location empty', () => {
    const n = baseNormalized({
      location: 'Samarkand',
      filters: { ...baseNormalized().filters, location: '' },
    });
    expect(buildSearchAdsFilterParamsFromNormalizedQuery(n)).toEqual({ location: 'Samarkand' });
  });

  it('omits condition any and false exchange', () => {
    const n = baseNormalized({
      filters: {
        ...baseNormalized().filters,
        condition: 'any',
        exchangeEnabled: false,
      },
    });
    expect(buildSearchAdsFilterParamsFromNormalizedQuery(n)).toEqual({});
  });
});

describe('stableSearchAdsFilterKey', () => {
  it('returns none for empty', () => {
    expect(stableSearchAdsFilterKey(undefined)).toBe('none');
    expect(stableSearchAdsFilterKey({})).toBe('none');
  });

  it('is order-invariant for same logical params', () => {
    const a = stableSearchAdsFilterKey({ minPrice: 1, maxPrice: 2 });
    const b = stableSearchAdsFilterKey({ maxPrice: 2, minPrice: 1 });
    expect(a).toBe(b);
  });
});

describe('buildCursorAdsQueryParams', () => {
  it('includes filter fields and omits undefined', () => {
    const q = buildCursorAdsQueryParams({
      categoryId: 'c1',
      limit: 20,
      sort: 'date_desc',
      minPrice: 100,
      location: 'X',
      exchangeOnly: true,
    });
    expect(q).toEqual({
      categoryId: 'c1',
      limit: 20,
      sort: 'date_desc',
      minPrice: 100,
      location: 'X',
      exchangeOnly: true,
    });
  });

  it('does not send exchangeOnly when false', () => {
    const q = buildCursorAdsQueryParams({ exchangeOnly: false });
    expect(q.exchangeOnly).toBeUndefined();
  });
});
