import { createSyncStorage } from '../storage/SyncStorage';
import { createDataStore } from './DataStore';
import type { ILogger } from '../logger/Logger';
import {
  chatMessageReceived,
  famousMergePaymos,
  famousResetFavoritesLocal,
  famousSetPinnedPaymosExplicit,
  notificationsSetBadgeCount,
  searchAddQuery,
  settingsMerge,
} from './actions';
import { initialAppState } from './types';
import type { AppState } from './types';

describe('DataStore', () => {
  it('dispatch updates snapshot, notifies listeners, and persists snapshot', () => {
    const logger: ILogger = {
      debug: jest.fn(),
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };

    const storage = createSyncStorage({ id: 'test.datastore.dispatch' });
    const storageKey = '@carelink/datastore/snapshot:test.dispatch';

    const store = createDataStore({ logger, syncStorage: storage, storageKey });
    const listener = jest.fn();
    store.subscribe(listener);

    store.dispatch(settingsMerge({ someFlag: true }));
    store.dispatch(chatMessageReceived({ chatId: 'c1', messageId: 'm1' }));
    store.dispatch(notificationsSetBadgeCount(7));
    store.dispatch(searchAddQuery('hello'));
    store.dispatch(
      famousMergePaymos([
        { id: 'p1', label: 'one' },
        { id: 'p2', label: 'two' },
        { id: 'p1', label: 'one-dup' },
      ])
    );

    const snapshot = store.getSnapshot();
    expect(snapshot.settings.someFlag).toBe(true);
    expect(snapshot.chat.unreadCountByChatId.c1).toBe(1);
    expect(snapshot.chat.lastMessageIdByChatId.c1).toBe('m1');
    expect(snapshot.notifications.badgeCount).toBe(7);
    expect(snapshot.search.savedQueries).toEqual(['hello']);
    expect(snapshot.famous.paymos.map((p) => p.id)).toEqual(['p1', 'p2']);

    expect(listener).toHaveBeenCalledTimes(5);

    const persisted = storage.getJson<AppState>(storageKey);
    expect(persisted).toEqual(snapshot);
  });

  it('unsubscribe stops notifications', () => {
    const logger: ILogger = {
      debug: jest.fn(),
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };

    const storage = createSyncStorage({ id: 'test.datastore.unsubscribe' });
    const storageKey = '@carelink/datastore/snapshot:test.unsubscribe';
    const store = createDataStore({ logger, syncStorage: storage, storageKey });

    const listener1 = jest.fn();
    const listener2 = jest.fn();

    const unsub1 = store.subscribe(listener1);
    store.subscribe(listener2);

    unsub1();
    store.dispatch(settingsMerge({ a: 1 }));

    expect(listener1).toHaveBeenCalledTimes(0);
    expect(listener2).toHaveBeenCalledTimes(1);
  });

  it('hydrate loads snapshot from SyncStorage', async () => {
    const logger: ILogger = {
      debug: jest.fn(),
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };

    const storage = createSyncStorage({ id: 'test.datastore.hydrate' });
    const storageKey = '@carelink/datastore/snapshot:test.hydrate';

    const custom: AppState = {
      ...initialAppState,
      notifications: { badgeCount: 42 },
      famous: { paymos: [], pinnedPaymosIds: [] },
      search: { savedQueries: ['q1'] },
    };

    storage.setJson(storageKey, custom);

    const store = createDataStore({ logger, syncStorage: storage, storageKey });
    const listener = jest.fn();
    store.subscribe(listener);

    await store.hydrate();

    expect(store.getSnapshot()).toEqual(custom);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('hydrate migrates legacy famous.searchQueries to search.savedQueries', async () => {
    const logger: ILogger = {
      debug: jest.fn(),
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };

    const storage = createSyncStorage({ id: 'test.datastore.hydrate.legacy.search' });
    const storageKey = '@carelink/datastore/snapshot:test.hydrate.legacy.search';

    storage.setJson(storageKey, {
      ...initialAppState,
      famous: {
        ...initialAppState.famous,
        searchQueries: ['legacy-q'],
      },
      search: undefined,
    } as unknown);

    const store = createDataStore({ logger, syncStorage: storage, storageKey });
    await store.hydrate();

    expect(store.getSnapshot().search.savedQueries).toEqual(['legacy-q']);
  });

  it('famousMergePaymos drops pinned ids that are no longer present in paymos (cap / eviction)', () => {
    const logger: ILogger = {
      debug: jest.fn(),
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };

    const storage = createSyncStorage({ id: 'test.datastore.famous.merge.pinned' });
    const storageKey = '@carelink/datastore/snapshot:test.famous.merge.pinned';
    const store = createDataStore({ logger, syncStorage: storage, storageKey });

    store.dispatch(famousMergePaymos([{ id: 'p1', label: 'a' }, { id: 'p2', label: 'b' }]));
    store.dispatch(famousSetPinnedPaymosExplicit('p1', true));
    store.dispatch(famousSetPinnedPaymosExplicit('ghost', true));

    expect(new Set(store.getSnapshot().famous.pinnedPaymosIds)).toEqual(new Set(['p1', 'ghost']));

    store.dispatch(famousMergePaymos([{ id: 'p3', label: 'c' }]));

    const snap = store.getSnapshot().famous;
    expect(snap.paymos.map((p) => p.id)).toEqual(['p3', 'p1', 'p2']);
    expect(snap.pinnedPaymosIds).toEqual(['p1']);
  });

  it('famousResetFavoritesLocal clears paymos and pins but keeps search', () => {
    const logger: ILogger = {
      debug: jest.fn(),
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };
    const storage = createSyncStorage({ id: 'test.datastore.famous.resetFav' });
    const storageKey = '@carelink/datastore/snapshot:test.famous.resetFav';
    const store = createDataStore({ logger, syncStorage: storage, storageKey });

    store.dispatch(searchAddQuery('saved-1'));
    store.dispatch(famousMergePaymos([{ id: 'x1', label: 'Ad' }]));
    store.dispatch(famousSetPinnedPaymosExplicit('x1', true));

    store.dispatch(famousResetFavoritesLocal());

    const snap = store.getSnapshot();
    expect(snap.famous.paymos).toEqual([]);
    expect(snap.famous.pinnedPaymosIds).toEqual([]);
    expect(snap.search.savedQueries).toEqual(['saved-1']);
  });
});

