import type { EventBus } from '@/core/events/EventBus';
import { createFavoriteRemoteSync } from '@/core/favorites/favoriteRemoteSync';

import { assertFavoritesModuleParams, type FavoritesModule } from './favoritesModule.types';
import type { CreateFavoritesModuleParams } from './favoritesPorts.types';

/**
 * Собирает изолированный runtime-модуль избранного (домен + интеграции).
 *
 * FF-4: внутри создаётся `createFavoriteRemoteSync` с переданными портами (в т.ч. `api`), без дублирования очереди.
 */
export function createFavoritesModule(params: CreateFavoritesModuleParams): FavoritesModule {
  assertFavoritesModuleParams(params);

  const inner = createFavoriteRemoteSync({
    dataStore: params.dataStore,
    queryClient: params.queryClient,
    eventBus: params.eventBus as EventBus,
    api: params.api,
  });

  const remoteSync = Object.freeze({
    enqueue: (adId: string) => inner.enqueue(adId),
    flushNow: (adId: string) => inner.flushNow(adId),
  });

  return Object.freeze({
    version: 1 as const,
    remoteSync,
    dispose: () => {
      inner.dispose();
    },
  });
}
