import { createLocationCacheStore } from '../cache/locationCacheStore';

describe('locationCacheStore', () => {
  it('stores and reads by coordinate key', () => {
    let currentNow = 1_000;
    const store = createLocationCacheStore({
      id: 'location-cache.test.basic',
      now: () => currentNow,
      ttlMs: 1_000,
      maxEntries: 10,
    });
    const key = store.makeKey(41.311151, 69.279737, 'ru');

    store.set({
      key,
      lat: 41.311151,
      lng: 69.279737,
      lang: 'ru',
      addressLabel: 'Ташкент, Навои 10',
      provider: 'osm',
      completenessScore: 6,
      createdAtMs: currentNow,
      expiresAtMs: currentNow + 1_000,
      schemaVersion: 1,
    });

    const hit = store.getByCoordinate(41.311151, 69.279737, 'ru');
    expect(hit?.addressLabel).toBe('Ташкент, Навои 10');
    expect(store.stats().hitCount).toBe(1);
  });

  it('evicts least-recently-used entry on limit overflow', () => {
    let currentNow = 5_000;
    const store = createLocationCacheStore({
      id: 'location-cache.test.lru',
      now: () => currentNow,
      ttlMs: 10_000,
      maxEntries: 2,
    });
    const key1 = store.makeKey(1, 1, 'ru');
    const key2 = store.makeKey(2, 2, 'ru');
    const key3 = store.makeKey(3, 3, 'ru');

    store.set({
      key: key1,
      lat: 1,
      lng: 1,
      lang: 'ru',
      addressLabel: 'A',
      provider: 'osm',
      completenessScore: 1,
      createdAtMs: currentNow,
      expiresAtMs: currentNow + 10_000,
      schemaVersion: 1,
    });
    currentNow += 1;
    store.set({
      key: key2,
      lat: 2,
      lng: 2,
      lang: 'ru',
      addressLabel: 'B',
      provider: 'osm',
      completenessScore: 1,
      createdAtMs: currentNow,
      expiresAtMs: currentNow + 10_000,
      schemaVersion: 1,
    });
    // Touch key1 so key2 becomes LRU.
    currentNow += 1;
    store.getByKey(key1);
    currentNow += 1;
    store.set({
      key: key3,
      lat: 3,
      lng: 3,
      lang: 'ru',
      addressLabel: 'C',
      provider: 'osm',
      completenessScore: 1,
      createdAtMs: currentNow,
      expiresAtMs: currentNow + 10_000,
      schemaVersion: 1,
    });

    expect(store.getByKey(key1)).not.toBeNull();
    expect(store.getByKey(key2)).toBeNull();
    expect(store.getByKey(key3)).not.toBeNull();
  });

  it('drops expired entries on read', () => {
    let currentNow = 10_000;
    const store = createLocationCacheStore({
      id: 'location-cache.test.ttl',
      now: () => currentNow,
      ttlMs: 10,
      maxEntries: 10,
    });
    const key = store.makeKey(10, 20, 'ru');
    store.set({
      key,
      lat: 10,
      lng: 20,
      lang: 'ru',
      addressLabel: 'X',
      provider: 'osm',
      completenessScore: 1,
      createdAtMs: currentNow,
      expiresAtMs: currentNow + 10,
      schemaVersion: 1,
    });
    currentNow += 20;
    expect(store.getByKey(key)).toBeNull();
    expect(store.stats().expiredEntries).toBe(1);
  });
});
