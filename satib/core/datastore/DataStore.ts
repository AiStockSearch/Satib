import type { ILogger } from '../logger/Logger';
import { initialAppState } from './types';
import type { AppState } from './types';
import type { DataStoreAction } from './actions';
import { reduceDataStore } from './reducer';
import type { ISyncStorageAdapter } from '../storage/SyncStorage';

export type Unsubscribe = () => void;

export type DataStoreListener = (next: AppState) => void;

export type CreateDataStoreDeps = {
  logger: ILogger;
  syncStorage: ISyncStorageAdapter;
  storageKey?: string;
  initialState?: AppState;
};

export interface IDataStore {
  getSnapshot(): AppState;
  subscribe(listener: DataStoreListener): Unsubscribe;
  dispatch(action: DataStoreAction): void;
  hydrate(): Promise<void>;
  persistSnapshot(): void;
}

export function createDataStore(deps: CreateDataStoreDeps): IDataStore {
  const storageKey = deps.storageKey ?? '@carelink/datastore/snapshot';
  let state: AppState = deps.initialState ?? initialAppState;
  const listeners = new Set<DataStoreListener>();

  const notify = (): void => {
    for (const l of listeners) {
      l(state);
    }
  };

  const persistSnapshot = (): void => {
    try {
      deps.syncStorage.setJson(storageKey, state);
    } catch (err) {
      deps.logger.error('datastore.persistSnapshot.failed', {
        storageKey,
        error: err instanceof Error ? { name: err.name, message: err.message } : String(err),
      });
    }
  };

  const hydrate = async (): Promise<void> => {
    try {
      const snapshot = deps.syncStorage.getJson<AppState>(storageKey);
      if (snapshot) {
        const legacySearchQueries = (
          snapshot as AppState & {
            famous?: { searchQueries?: AppState['search']['savedQueries'] };
          }
        ).famous?.searchQueries;

        state = {
          ...snapshot,
          search: snapshot.search ?? {
            savedQueries: legacySearchQueries ?? [],
          },
        };
      }
      notify();
    } catch (err) {
      deps.logger.error('datastore.hydrate.failed', {
        storageKey,
        error: err instanceof Error ? { name: err.name, message: err.message } : String(err),
      });
    }
  };

  const dispatch = (action: DataStoreAction): void => {
    state = reduceDataStore(state, action);
    notify();
    persistSnapshot();
  };

  const subscribe = (listener: DataStoreListener): Unsubscribe => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  return {
    getSnapshot: () => state,
    subscribe,
    dispatch,
    hydrate,
    persistSnapshot,
  };
}
