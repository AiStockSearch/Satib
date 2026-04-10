import type { FamousSearchQuery } from '@/core/datastore/types';
import type { NormalizedSearchQuery } from '@/utils/searchFilters';

import {
  normalizedSearchMatchesParentListing,
  pickNormalizedSearchQueryForParentListing,
} from './pickNormalizedSearchQueryForParentListing';

function nq(partial: Partial<NormalizedSearchQuery> & Pick<NormalizedSearchQuery, 'filters'>): NormalizedSearchQuery {
  return {
    query: '',
    categoryPath: '',
    location: '',
    sortLabel: '',
    emailEnabled: false,
    ...partial,
  };
}

describe('normalizedSearchMatchesParentListing', () => {
  it('false for empty parent title', () => {
    const q = nq({ filters: { category: 'Транспорт › А', location: '', price: { min: null, max: null }, condition: 'any', diagonal: [], processorManufacturers: [], processorModels: [], rating: { from: 0, to: 10 }, exchangeEnabled: false, mapSource: 'list', mapPoint: null } });
    expect(normalizedSearchMatchesParentListing(q, '')).toBe(false);
    expect(normalizedSearchMatchesParentListing(q, '   ')).toBe(false);
  });

  it('true when parent title appears in filters.category', () => {
    const q = nq({
      categoryPath: 'x',
      filters: {
        category: 'Транспорт › Легковые',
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
      },
    });
    expect(normalizedSearchMatchesParentListing(q, 'Транспорт')).toBe(true);
  });

  it('true when parent title appears in categoryPath', () => {
    const q = nq({
      categoryPath: 'Транспорт › Легковые',
      filters: {
        category: 'Легковые',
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
      },
    });
    expect(normalizedSearchMatchesParentListing(q, 'Транспорт')).toBe(true);
  });
});

describe('pickNormalizedSearchQueryForParentListing', () => {
  it('returns last matching query', () => {
    const older = nq({
      query: 'Транспорт',
      filters: {
        category: 'Транспорт',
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
      },
    });
    const newer = nq({
      ...older,
      location: 'Tashkent',
      filters: { ...older.filters, location: 'Tashkent' },
    });
    const unrelated = nq({
      query: 'Другое',
      filters: {
        category: 'Недвижимость',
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
      },
    });
    const list: FamousSearchQuery[] = [older, unrelated, newer];
    expect(pickNormalizedSearchQueryForParentListing(list, 'Транспорт')).toBe(newer);
  });

  it('ignores string-only saved queries', () => {
    const list: FamousSearchQuery[] = ['plain string'];
    expect(pickNormalizedSearchQueryForParentListing(list, 'Транспорт')).toBeUndefined();
  });
});
