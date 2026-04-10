import { isHomeSubcategoriesSortAppliedToQuery } from './isHomeSubcategoriesSortAppliedToQuery';

describe('isHomeSubcategoriesSortAppliedToQuery', () => {
  it.each([
    ['new', true],
    ['old', true],
    ['reset', false],
    ['unknown', false],
    ['', false],
  ] as const)('for %j returns %s', (sortId, expected) => {
    expect(isHomeSubcategoriesSortAppliedToQuery(sortId)).toBe(expected);
  });

  it('returns false for null and undefined', () => {
    expect(isHomeSubcategoriesSortAppliedToQuery(null)).toBe(false);
    expect(isHomeSubcategoriesSortAppliedToQuery(undefined)).toBe(false);
  });
});
