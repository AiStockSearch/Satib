/**
 * @module @/features/favorites
 *
 * **Назначение:** доменный модуль **избранного** (local-first Famous + синх с сервером).
 * UI остаётся в atoms/molecules/organisms и connected-экранах; здесь — фабрика runtime и
 * далее хуки/команды (FF-5+).
 *
 * **Импорт снаружи:** только из этого файла (`import { … } from '@/features/favorites'`).
 */

export { createFavoritesModule } from './createFavoritesModule';
export type { FavoritesModule, FavoritesRemoteSyncBinding } from './favoritesModule.types';
export { assertFavoritesModuleParams } from './favoritesModule.types';
export type {
  CreateFavoritesModuleParams,
  FavoritesApiPort,
  FavoritesDataStorePort,
  FavoritesEventBusPort,
  FavoritesQueryClientPort,
} from './favoritesPorts.types';

/** Чистый домен (merge paymo, id, политика pin). */
export {
  buildPaymosItemFromHybridSnapshot,
  buildPaymosItemFromListingCard,
  buildPaymosItemFromSimilarListingRow,
  isValidFavoriteAdId,
  normalizeFavoriteAdId,
  shouldMergePaymoBeforePinToggle,
} from './domain';
export type {
  FavoriteListingCardLike,
  HybridFavoritePaymoSnapshot,
  SimilarListingPaymoInput,
} from './domain';

/** React: счётчик pin, isPinned, команды toggle+enqueue (FF-5). */
export { useFavoriteCommands, useFavoriteIsPinned, useFavoritePinnedCount } from './react';
export type { FavoriteCommands, FavoriteHybridToggleOptions } from './react';

/** Home / HomeSubcategories: контракт ♡ для блока рекомендаций (Famous + remote sync). */
export { useHomeRecommendationsFavoriteControls } from './homeRecommendations';
export type { HomeRecommendationsFavoriteControls } from './homeRecommendations';
