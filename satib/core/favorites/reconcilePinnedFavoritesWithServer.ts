import type { QueryClient } from '@tanstack/react-query';

import { favoritesApi } from '@/api/ads';
import type { IDataStore } from '@/core/datastore/DataStore';

import { applyFavoriteServerTruth } from './applyFavoriteServerTruth';

const DEFAULT_CHUNK = 6;

/**
 * Сверка закреплённых id с сервером (логин, фокус таба «Избранное», ручной вызов).
 * Ошибки по отдельным id игнорируются.
 */
export async function reconcilePinnedFavoritesWithServer(params: {
  dataStore: IDataStore;
  queryClient: QueryClient;
  adIds: readonly string[];
  chunkSize?: number;
}): Promise<void> {
  const { dataStore, queryClient, chunkSize = DEFAULT_CHUNK } = params;
  const ids = [...new Set(params.adIds.map((id) => id.trim()).filter(Boolean))];
  for (let i = 0; i < ids.length; i += chunkSize) {
    const chunk = ids.slice(i, i + chunkSize);
    await Promise.all(
      chunk.map(async (adId) => {
        try {
          const r = await favoritesApi.check(adId);
          applyFavoriteServerTruth({ dataStore, queryClient, adId, isFavorite: r.isFavorite });
        } catch {
          // сеть/401 — пропускаем точку; следующий триггер повторит
        }
      })
    );
  }
}
