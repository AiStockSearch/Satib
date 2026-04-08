import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

import {
  createInitialMyAdsCacheState,
  myAdsCacheReducer,
} from '../myAdsPaginationReducer';

function mkItem(id: string): AdvertisementItemModel {
  return {
    id,
    title: '',
    priceText: '',
    locationText: '',
    status: 'active',
    statusText: '',
    counts: { views: 0, likes: 0, calls: 0, messages: 0 },
  };
}

describe('myAdsCacheReducer', () => {
  const keyA = 'ka';
  const keyB = 'kb';
  const keyC = 'kc';

  it('fetchStart with resetPages clears pages and loadedItems', () => {
    let s = createInitialMyAdsCacheState();
    s = myAdsCacheReducer(s, {
      type: 'fetchStart',
      key: keyA,
      requestId: 1,
      now: 1,
      resetPages: true,
    });
    s = myAdsCacheReducer(s, {
      type: 'fetchSuccess',
      key: keyA,
      requestId: 1,
      now: 2,
      page: 1,
      total: 2,
      hasMore: true,
      replaceAllPages: false,
      items: [mkItem('1')],
    });
    s = myAdsCacheReducer(s, {
      type: 'fetchStart',
      key: keyA,
      requestId: 2,
      now: 3,
      resetPages: true,
    });
    const e = s.entries[keyA];
    expect(e?.pages).toEqual({});
    expect(e?.loadedItems).toEqual([]);
    expect(e?.isFetching).toBe(true);
  });

  it('fetchSuccess merges pages and flattens loadedItems in page order', () => {
    let s = createInitialMyAdsCacheState();
    s = myAdsCacheReducer(s, { type: 'fetchStart', key: keyA, requestId: 1, now: 1, resetPages: true });
    s = myAdsCacheReducer(s, {
      type: 'fetchSuccess',
      key: keyA,
      requestId: 1,
      now: 2,
      page: 1,
      total: null,
      hasMore: true,
      replaceAllPages: false,
      items: [mkItem('p1')],
    });
    s = myAdsCacheReducer(s, { type: 'fetchStart', key: keyA, requestId: 2, now: 3, resetPages: false });
    s = myAdsCacheReducer(s, {
      type: 'fetchSuccess',
      key: keyA,
      requestId: 2,
      now: 4,
      page: 2,
      total: null,
      hasMore: false,
      replaceAllPages: false,
      items: [mkItem('p2')],
    });
    const e = s.entries[keyA];
    expect(e?.pages[1]?.map((x) => x.id)).toEqual(['p1']);
    expect(e?.pages[2]?.map((x) => x.id)).toEqual(['p2']);
    expect(e?.loadedItems.map((x) => x.id)).toEqual(['p1', 'p2']);
    expect(e?.page).toBe(2);
  });

  it('fetchSuccess with replaceAllPages drops other pages', () => {
    let s = createInitialMyAdsCacheState();
    s = myAdsCacheReducer(s, { type: 'fetchStart', key: keyA, requestId: 1, now: 1, resetPages: true });
    s = myAdsCacheReducer(s, {
      type: 'fetchSuccess',
      key: keyA,
      requestId: 1,
      now: 2,
      page: 1,
      total: null,
      hasMore: true,
      replaceAllPages: false,
      items: [mkItem('a')],
    });
    s = myAdsCacheReducer(s, { type: 'fetchStart', key: keyA, requestId: 2, now: 3, resetPages: false });
    s = myAdsCacheReducer(s, {
      type: 'fetchSuccess',
      key: keyA,
      requestId: 2,
      now: 4,
      page: 2,
      total: null,
      hasMore: false,
      replaceAllPages: false,
      items: [mkItem('b')],
    });
    s = myAdsCacheReducer(s, { type: 'fetchStart', key: keyA, requestId: 3, now: 5, resetPages: false });
    s = myAdsCacheReducer(s, {
      type: 'fetchSuccess',
      key: keyA,
      requestId: 3,
      now: 6,
      page: 1,
      total: 1,
      hasMore: false,
      replaceAllPages: true,
      items: [mkItem('fresh')],
    });
    const e = s.entries[keyA];
    expect(Object.keys(e?.pages ?? {})).toEqual(['1']);
    expect(e?.loadedItems.map((x) => x.id)).toEqual(['fresh']);
  });

  it('ignores fetchSuccess when requestId does not match', () => {
    let s = createInitialMyAdsCacheState();
    s = myAdsCacheReducer(s, { type: 'fetchStart', key: keyA, requestId: 2, now: 1, resetPages: true });
    s = myAdsCacheReducer(s, {
      type: 'fetchSuccess',
      key: keyA,
      requestId: 1,
      now: 2,
      page: 1,
      total: null,
      hasMore: false,
      replaceAllPages: false,
      items: [mkItem('stale')],
    });
    expect(s.entries[keyA]?.pages).toEqual({});
    expect(s.entries[keyA]?.loadedItems).toEqual([]);
  });

  it('fetchError and clearError respect requestId and key', () => {
    let s = createInitialMyAdsCacheState();
    s = myAdsCacheReducer(s, { type: 'fetchStart', key: keyA, requestId: 1, now: 1, resetPages: true });
    s = myAdsCacheReducer(s, {
      type: 'fetchError',
      key: keyA,
      requestId: 2,
      now: 2,
      errorText: 'x',
    });
    expect(s.entries[keyA]?.errorText).toBeNull();
    s = myAdsCacheReducer(s, {
      type: 'fetchError',
      key: keyA,
      requestId: 1,
      now: 3,
      errorText: 'boom',
    });
    expect(s.entries[keyA]?.errorText).toBe('boom');
    s = myAdsCacheReducer(s, { type: 'clearError', key: keyA, now: 4 });
    expect(s.entries[keyA]?.errorText).toBeNull();
  });

  it('evicts oldest cache entry when exceeding maxEntries', () => {
    let s = createInitialMyAdsCacheState({ maxEntries: 2 });
    const load = (key: string, req: number) => {
      s = myAdsCacheReducer(s, { type: 'fetchStart', key, requestId: req, now: req, resetPages: true });
      s = myAdsCacheReducer(s, {
        type: 'fetchSuccess',
        key,
        requestId: req,
        now: req + 10,
        page: 1,
        total: 1,
        hasMore: false,
        replaceAllPages: false,
        items: [mkItem(key)],
      });
    };
    load(keyA, 1);
    load(keyB, 2);
    expect(s.entries[keyA]).toBeDefined();
    expect(s.entries[keyB]).toBeDefined();
    load(keyC, 3);
    expect(s.entries[keyA]).toBeUndefined();
    expect(s.entries[keyB]).toBeDefined();
    expect(s.entries[keyC]).toBeDefined();
    expect(s.lruKeys).toEqual([keyB, keyC]);
  });
});
