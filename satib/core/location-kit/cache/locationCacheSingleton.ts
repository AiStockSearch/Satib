import { createSyncStorage } from '@/core/storage';

import { createLocationCacheStore } from './locationCacheStore';

export const LOCATION_HISTORY_TTL_MS = 60 * 60 * 1000;
export const LOCATION_HISTORY_MAX_ENTRIES = 3000;
export const FORWARD_QUERY_POINTERS_STORAGE_KEY = '@satib/location-kit/forward-history-query-map-v1';

export const locationHistoryCacheStore = createLocationCacheStore({
  id: 'locationKit.locationHistoryCache',
  ttlMs: LOCATION_HISTORY_TTL_MS,
  maxEntries: LOCATION_HISTORY_MAX_ENTRIES,
});

export const forwardQueryPointersStorage = createSyncStorage({
  id: 'locationKit.forwardHistoryQueryMap',
});
