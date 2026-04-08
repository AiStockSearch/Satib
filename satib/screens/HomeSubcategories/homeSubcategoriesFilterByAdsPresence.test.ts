import {
  filterHomeSubcategoryItemsByAdsPresence,
  isHomeSubcategoriesAdsPresenceLoading,
} from './homeSubcategoriesFilterByAdsPresence';

describe('homeSubcategoriesFilterByAdsPresence', () => {
  const items = [{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }];

  it('returns [] while any presence query is loading', () => {
    const out = filterHomeSubcategoryItemsByAdsPresence(items, [
      { data: { data: [{ id: '1' } as any], nextCursor: null, hasMore: false }, isError: false, isLoading: true },
      { data: { data: [], nextCursor: null, hasMore: false }, isError: false, isLoading: false },
    ]);
    expect(out).toEqual([]);
  });

  it('filters out categories with zero ads', () => {
    const out = filterHomeSubcategoryItemsByAdsPresence(items, [
      { data: { data: [{ id: '1' } as any], nextCursor: null, hasMore: false }, isError: false, isLoading: false },
      { data: { data: [], nextCursor: null, hasMore: false }, isError: false, isLoading: false },
    ]);
    expect(out).toEqual([items[0]]);
  });

  it('keeps row on query error', () => {
    const out = filterHomeSubcategoryItemsByAdsPresence(items, [
      { data: undefined, isError: true, isLoading: false },
      { data: { data: [], nextCursor: null, hasMore: false }, isError: false, isLoading: false },
    ]);
    expect(out).toEqual([items[0]]);
  });

  it('isHomeSubcategoriesAdsPresenceLoading', () => {
    expect(isHomeSubcategoriesAdsPresenceLoading(0, [{ isLoading: true }])).toBe(false);
    expect(isHomeSubcategoriesAdsPresenceLoading(2, [{ isLoading: false }, { isLoading: true }])).toBe(true);
  });
});
