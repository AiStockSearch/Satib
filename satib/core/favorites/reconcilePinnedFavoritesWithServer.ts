import type { QueryClient } from '@tanstack/react-query';

import { favoritesApi } from '@/api/ads';
import type { IDataStore } from '@/core/datastore/DataStore';

import { applyFavoriteServerTruth } from './applyFavoriteServerTruth';

const DEFAULT_BULK_CHUNK = 80;

/**
 * Сверка закреплённых id с сервером (логин, фокус таба «Избранное», ручной вызов).
 * Чанки POST bulk check; ошибки по чанку игнорируются.
 */
export async function reconcilePinnedFavoritesWithServer(params: {
  dataStore: IDataStore;
  queryClient: QueryClient;
  adIds: readonly string[];
  chunkSize?: number;
}): Promise<void> {
  const { dataStore, queryClient, chunkSize = DEFAULT_BULK_CHUNK } = params;
  const ids = [...new Set(params.adIds.map((id) => id.trim()).filter(Boolean))];

  for (let i = 0; i < ids.length; i += chunkSize) {
    const chunk = ids.slice(i, i + chunkSize);
    try {
      const { favorites } = await favoritesApi.bulkCheck({ ad_ids: chunk });
      const favSet = new Set(favorites);
      for (const adId of chunk) {
        applyFavoriteServerTruth({ dataStore, queryClient, adId, isFavorite: favSet.has(adId) });
      }
    } catch {
      // сеть/401 — пропускаем чанк
    }
  }
}
