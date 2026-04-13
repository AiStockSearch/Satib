/**
 * Публичный результат фабрики (версия API модуля).
 * Параметры фабрики — `CreateFavoritesModuleParams` в `favoritesPorts.types.ts`.
 */

import type { FavoriteRemoteSync } from '@/core/favorites/favoriteRemoteSync';

import type { CreateFavoritesModuleParams } from './favoritesPorts.types';

/** Дебаунс-синк на сервер (делегат `createFavoriteRemoteSync`). */
export type FavoritesRemoteSyncBinding = Pick<FavoriteRemoteSync, 'enqueue' | 'flushNow'>;

/** Публичный объект, возвращаемый `createFavoritesModule`. */
export type FavoritesModule = Readonly<{
  version: 1;
  remoteSync: FavoritesRemoteSyncBinding;
  /**
   * Идемпотентный: снимает таймеры внутреннего remote sync (повторные вызовы безопасны).
   */
  dispose: () => void;
}>;

/** @internal Проверка, что модуль собран с полным набором портов (тесты / CI). */
export function assertFavoritesModuleParams(params: CreateFavoritesModuleParams): void {
  if (!params.dataStore || !params.eventBus || !params.queryClient || !params.api) {
    // Invariant for integrators — not user-facing copy.
    // eslint-disable-next-line lingui/no-unlocalized-strings -- dev-time guard
    throw new Error('createFavoritesModule: missing port (dataStore, eventBus, queryClient, api)');
  }
}
