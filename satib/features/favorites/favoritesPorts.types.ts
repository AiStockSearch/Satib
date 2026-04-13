import type { QueryClient } from '@tanstack/react-query';

import type {
  AddFavoriteResponseDto,
  CheckFavoriteResponseDto,
  RemoveFavoriteResponseDto,
} from '@/api/ads/favoritesApi';
import type { IDataStore } from '@/core/datastore/DataStore';
import type { EventBus } from '@/core/events/EventBus';

/**
 * Порты домена избранного: тонкие границы вокруг существующих реализаций (`core`, `api`).
 * Реализация фабрики подключает конкретные инстансы из `AppCoreProvider` / `favoritesApi`.
 */

/** MMKV-backed store: dispatch Famous-actions, snapshot для pinned/paymos. */
export type FavoritesDataStorePort = IDataStore;

/** Шина приложения: emit/on для `favorites:*` и др. */
export type FavoritesEventBusPort = Pick<EventBus, 'emit' | 'on' | 'once'>;

/** React Query — патчи кэша после sync (как в `favoriteRemoteSync`). */
export type FavoritesQueryClientPort = QueryClient;

/** HTTP add/remove/check избранного. */
export type FavoritesApiPort = Readonly<{
  check: (adId: string) => Promise<CheckFavoriteResponseDto>;
  add: (adId: string) => Promise<AddFavoriteResponseDto>;
  remove: (adId: string) => Promise<RemoveFavoriteResponseDto>;
}>;

/** Зависимости фабрики `createFavoritesModule` (FF-2). */
export type CreateFavoritesModuleParams = Readonly<{
  dataStore: FavoritesDataStorePort;
  eventBus: FavoritesEventBusPort;
  queryClient: FavoritesQueryClientPort;
  api: FavoritesApiPort;
}>;
