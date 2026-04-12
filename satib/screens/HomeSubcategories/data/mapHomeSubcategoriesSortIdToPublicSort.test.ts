import { mapHomeSubcategoriesSortIdToPublicSort } from './mapHomeSubcategoriesSortIdToPublicSort';

describe('mapHomeSubcategoriesSortIdToPublicSort', () => {
  it.each([
    ['date_desc', 'date_desc'],
    ['date_asc', 'date_asc'],
    ['popular', 'views_desc'],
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
