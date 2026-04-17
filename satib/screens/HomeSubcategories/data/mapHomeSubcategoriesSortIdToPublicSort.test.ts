import { mapHomeSubcategoriesSortIdToPublicSort } from './mapHomeSubcategoriesSortIdToPublicSort';

describe('mapHomeSubcategoriesSortIdToPublicSort', () => {
  it.each([
    ['date_desc', 'createdAt:desc'],
    ['date_asc', 'createdAt:asc'],
    ['price_asc', 'price:asc'],
    ['price_desc', 'price:desc'],
    ['popular', 'views:desc'],
  ] as const)('maps %j → %j', (sortId, expected) => {
    expect(mapHomeSubcategoriesSortIdToPublicSort(sortId)).toBe(expected);
  });

  it.each([null, undefined, '', 'reset', 'unknown', 'new', 'old'] as const)(
    'maps %j → undefined',
    (sortId) => {
      expect(mapHomeSubcategoriesSortIdToPublicSort(sortId)).toBeUndefined();
    }
  );
});
