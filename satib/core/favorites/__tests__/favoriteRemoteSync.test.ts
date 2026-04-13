import { QueryClient } from '@tanstack/react-query';

import { EventBus } from '@/core/events';
import { famousTogglePinnedPaymosId } from '@/core/datastore/actions';
import { createDataStore } from '@/core/datastore/DataStore';
import { createSyncStorage } from '@/core/storage/SyncStorage';
import type { ILogger } from '@/core/logger/Logger';

import { createFavoriteRemoteSync, FAVORITE_REMOTE_SYNC_DEBOUNCE_MS } from '../favoriteRemoteSync';

const silentLogger: ILogger = {
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

function createTestDataStore() {
  const storage = createSyncStorage({ id: 'test.favoriteRemoteSync.ds' });
  return createDataStore({
    logger: silentLogger,
    syncStorage: storage,
    storageKey: '@carelink/datastore/snapshot:test.favoriteRemoteSync',
  });
}

describe('createFavoriteRemoteSync', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('debounces multiple enqueue calls into one API request per final pinned state', async () => {
    const dataStore = createTestDataStore();
    await dataStore.hydrate();
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const eventBus = new EventBus();
    const mockAdd = jest.fn().mockResolvedValue({ added: true });
    const mockRemove = jest.fn().mockResolvedValue({ removed: true });
    const mockCheck = jest.fn();

    const sync = createFavoriteRemoteSync({
      dataStore,
      queryClient,
      eventBus,
      debounceMs: FAVORITE_REMOTE_SYNC_DEBOUNCE_MS,
      api: { add: mockAdd, remove: mockRemove, check: mockCheck },
    });

    dataStore.dispatch(famousTogglePinnedPaymosId('a1'));
    sync.enqueue('a1');
    dataStore.dispatch(famousTogglePinnedPaymosId('a1'));
    sync.enqueue('a1');
    dataStore.dispatch(famousTogglePinnedPaymosId('a1'));
    sync.enqueue('a1');

    expect(mockAdd).not.toHaveBeenCalled();
    jest.advanceTimersByTime(FAVORITE_REMOTE_SYNC_DEBOUNCE_MS);
    await Promise.resolve();

    expect(mockAdd).toHaveBeenCalledTimes(1);
    expect(mockAdd).toHaveBeenCalledWith('a1');
    expect(mockRemove).not.toHaveBeenCalled();

    sync.dispose();
  });

  it('flushNow bypasses debounce', async () => {
    const dataStore = createTestDataStore();
    await dataStore.hydrate();
    const queryClient = new QueryClient();
    const eventBus = new EventBus();
    const mockAdd = jest.fn().mockResolvedValue({ added: true });
    const mockRemove = jest.fn().mockResolvedValue({ removed: true });
    const mockCheck = jest.fn();

    const sync = createFavoriteRemoteSync({
      dataStore,
      queryClient,
      eventBus,
      api: { add: mockAdd, remove: mockRemove, check: mockCheck },
    });

    dataStore.dispatch(famousTogglePinnedPaymosId('b1'));
    sync.enqueue('b1');
    sync.flushNow('b1');

    await Promise.resolve();
    expect(mockAdd).toHaveBeenCalledTimes(1);

    sync.dispose();
  });

  it('dispose cancels pending debounced sync', async () => {
    const dataStore = createTestDataStore();
    await dataStore.hydrate();
    const queryClient = new QueryClient();
    const eventBus = new EventBus();
    const mockAdd = jest.fn();
    const mockRemove = jest.fn();
    const mockCheck = jest.fn();

    const sync = createFavoriteRemoteSync({
      dataStore,
      queryClient,
      eventBus,
      debounceMs: FAVORITE_REMOTE_SYNC_DEBOUNCE_MS,
      api: { add: mockAdd, remove: mockRemove, check: mockCheck },
    });

    dataStore.dispatch(famousTogglePinnedPaymosId('z1'));
    sync.enqueue('z1');
    sync.dispose();
    jest.advanceTimersByTime(FAVORITE_REMOTE_SYNC_DEBOUNCE_MS);
    await Promise.resolve();

    expect(mockAdd).not.toHaveBeenCalled();
    expect(mockRemove).not.toHaveBeenCalled();
  });
});
