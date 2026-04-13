import type { QueryClient } from '@tanstack/react-query';

import type { AdDetailsResponseDto } from '@/api/ads';
import { favoritesApi } from '@/api/ads';
import type { EventBus } from '@/core/events';
import type { IDataStore } from '@/core/datastore/DataStore';

import { applyFavoriteServerTruth } from './applyFavoriteServerTruth';

export const FAVORITE_REMOTE_SYNC_DEBOUNCE_MS = 480;

const MAX_TAIL_SYNCS = 8;

type FavoritesApiLike = Pick<typeof favoritesApi, 'add' | 'remove' | 'check'>;

export type FavoriteRemoteSync = {
  enqueue: (adId: string) => void;
  /** Сброс debounce и немедленная попытка синка (уход с экрана Details). */
  flushNow: (adId: string) => void;
  dispose: () => void;
};

type CreateFavoriteRemoteSyncParams = {
  dataStore: IDataStore;
  queryClient: QueryClient;
  eventBus: EventBus;
  debounceMs?: number;
  api?: FavoritesApiLike;
};

function readPinned(dataStore: IDataStore, adId: string): boolean {
  return dataStore.getSnapshot().famous.pinnedPaymosIds.includes(adId);
}

function patchQueryCaches(queryClient: QueryClient, adId: string, isFavorite: boolean): void {
  queryClient.setQueryData<{ isFavorite: boolean }>(['ads', 'favorites', 'check', adId], { isFavorite });
  queryClient.setQueryData<AdDetailsResponseDto>(['ads', 'details', adId], (prev) =>
    prev ? { ...prev, isFavorite } : prev
  );
}

/**
 * Дебаунс синка избранного на сервер по adId: серия тапов → один add/remove по фактическому pinned в DataStore.
 * Политика: после успеха кэши RQ обновляются; при ошибке — check() и applyFavoriteServerTruth.
 * Для одного id запросы выстраиваются в очередь (цепочка промисов).
 */
export function createFavoriteRemoteSync(params: CreateFavoriteRemoteSyncParams): FavoriteRemoteSync {
  const { dataStore, queryClient, eventBus } = params;
  const debounceMs = params.debounceMs ?? FAVORITE_REMOTE_SYNC_DEBOUNCE_MS;
  const api = params.api ?? favoritesApi;
  const timers = new Map<string, ReturnType<typeof setTimeout>>();
  const chainTail = new Map<string, Promise<void>>();

  const emitSettled = (adId: string): void => {
    eventBus.emit('favorites:remote_sync_settled', { adId });
  };

  const emitReconciled = (adId: string, isPinned: boolean): void => {
    eventBus.emit('favorites:server_reconciled', { adId, isPinned });
  };

  const reconcileAfterFailure = async (adId: string): Promise<boolean> => {
    try {
      const r = await api.check(adId);
      applyFavoriteServerTruth({ dataStore, queryClient, adId, isFavorite: r.isFavorite });
      emitReconciled(adId, r.isFavorite);
      return true;
    } catch {
      return false;
    }
  };

  const runOnePass = async (safeId: string): Promise<void> => {
    try {
      let desiredPinned = readPinned(dataStore, safeId);
      for (let i = 0; i < MAX_TAIL_SYNCS; i++) {
        try {
          if (desiredPinned) await api.add(safeId);
          else await api.remove(safeId);
          patchQueryCaches(queryClient, safeId, desiredPinned);
          emitReconciled(safeId, desiredPinned);
        } catch {
          const recovered = await reconcileAfterFailure(safeId);
          if (!recovered) {
            eventBus.emit('favorites:remote_sync_failed', { adId: safeId });
          }
          break;
        }
        const nowPinned = readPinned(dataStore, safeId);
        if (nowPinned === desiredPinned) break;
        desiredPinned = nowPinned;
      }
    } finally {
      emitSettled(safeId);
    }
  };

  const enqueueChain = (safeId: string): void => {
    const prev = chainTail.get(safeId) ?? Promise.resolve();
    const next = prev
      .then(() => runOnePass(safeId))
      .catch(() => undefined)
      .then(() => {
        if (chainTail.get(safeId) === next) {
          chainTail.delete(safeId);
        }
      });
    chainTail.set(safeId, next);
  };

  const clearTimer = (safeId: string): void => {
    const t = timers.get(safeId);
    if (t) clearTimeout(t);
    timers.delete(safeId);
  };

  const scheduleFlush = (safeId: string): void => {
    clearTimer(safeId);
    timers.set(
      safeId,
      setTimeout(() => {
        timers.delete(safeId);
        enqueueChain(safeId);
      }, debounceMs)
    );
  };

  const enqueue = (adId: string): void => {
    const safeId = adId.trim();
    if (!safeId) return;
    scheduleFlush(safeId);
  };

  const flushNow = (adId: string): void => {
    const safeId = adId.trim();
    if (!safeId) return;
    clearTimer(safeId);
    enqueueChain(safeId);
  };

  const dispose = (): void => {
    for (const t of timers.values()) clearTimeout(t);
    timers.clear();
    chainTail.clear();
  };

  return { enqueue, flushNow, dispose };
}
