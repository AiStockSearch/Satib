jest.mock('@/api/ads', () => ({
  favoritesApi: {
    bulkCheck: jest.fn(),
  },
}));

import { QueryClient } from '@tanstack/react-query';

import { favoritesApi } from '@/api/ads';
import { famousSetPinnedPaymosExplicit, famousMergePaymos } from '@/core/datastore/actions';
import { createDataStore } from '@/core/datastore/DataStore';
import { createSyncStorage } from '@/core/storage/SyncStorage';
import type { ILogger } from '@/core/logger/Logger';

import { reconcilePinnedFavoritesWithServer } from '../reconcilePinnedFavoritesWithServer';

const silentLogger: ILogger = {
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

describe('reconcilePinnedFavoritesWithServer', () => {
  it('bulkCheck per chunk and applies server truth', async () => {
    const bulkCheck = favoritesApi.bulkCheck as jest.Mock;
    bulkCheck.mockResolvedValueOnce({ favorites: ['a'] });

    const storage = createSyncStorage({ id: 'test.reconcile.bulk' });
    const dataStore = createDataStore({
      logger: silentLogger,
      syncStorage: storage,
      storageKey: '@carelink/datastore/snapshot:test.reconcile.bulk',
    });
    await dataStore.hydrate();
    dataStore.dispatch(famousMergePaymos([{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }]));
    dataStore.dispatch(famousSetPinnedPaymosExplicit('a', true));
    dataStore.dispatch(famousSetPinnedPaymosExplicit('b', true));

    const qc = new QueryClient();
    await reconcilePinnedFavoritesWithServer({
      dataStore,
      queryClient: qc,
      adIds: ['a', 'b'],
      chunkSize: 10,
    });

    expect(bulkCheck).toHaveBeenCalledTimes(1);
    expect(bulkCheck).toHaveBeenCalledWith({ ad_ids: ['a', 'b'] });

    const pins = new Set(dataStore.getSnapshot().famous.pinnedPaymosIds);
    expect(pins.has('a')).toBe(true);
    expect(pins.has('b')).toBe(false);
    expect(qc.getQueryData(['ads', 'favorites', 'check', 'a'])).toEqual({ isFavorite: true });
    expect(qc.getQueryData(['ads', 'favorites', 'check', 'b'])).toEqual({ isFavorite: false });
  });
});
