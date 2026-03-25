import type { FamousSearchQuery } from '@/core/datastore/types';

import { getSavedSearchQueryKey } from './savedSearchQueries';

describe('getSavedSearchQueryKey', () => {
  it.each([
    ['plain', 'plain'],
    ['  trimmed  ', 'trimmed'],
    ['', ''],
    ['   ', ''],
  ])('trims string queries: %j → %j', (input, expected) => {
    expect(getSavedSearchQueryKey(input as FamousSearchQuery)).toBe(expected);
  });

  it('stringifies object queries', () => {
    const q: FamousSearchQuery = { query: 'квартиры', categoryPath: '/a' };
    expect(getSavedSearchQueryKey(q)).toBe(JSON.stringify(q));
  });

  it('matches JSON.stringify key ordering of the input object', () => {
    const a: FamousSearchQuery = { query: '1', categoryPath: 'x' };
    const b: FamousSearchQuery = { categoryPath: 'x', query: '1' };
    expect(getSavedSearchQueryKey(a)).not.toBe(getSavedSearchQueryKey(b));
  });
});
