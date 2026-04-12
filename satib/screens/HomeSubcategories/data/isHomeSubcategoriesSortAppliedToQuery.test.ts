import { isHomeSubcategoriesSortAppliedToQuery } from './isHomeSubcategoriesSortAppliedToQuery';

describe('isHomeSubcategoriesSortAppliedToQuery', () => {
  it.each([
    ['date_desc', true],
    ['date_asc', true],
    ['popular', true],
    ['reset', false],
    ['unknown', false],
    ['', false],
    ['new', false],
    ['old', false],
  ] as const)('for %j returns %s', (sortId, expected) => {
    expect(isHomeSubcategoriesSortAppliedToQuery(sortId)).toBe(expected);
  });

  it('returns false for null and undefined', () => {
    expect(isHomeSubcategoriesSortAppliedToQuery(null)).toBe(false);
    expect(isHomeSubcategoriesSortAppliedToQuery(undefined)).toBe(false);
  });
});
