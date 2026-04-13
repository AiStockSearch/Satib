/**
 * Чистый домен избранного (без React / навигации).
 * Импорт из приложения: предпочтительно через `@/features/favorites` (barrel).
 */

export { normalizeFavoriteAdId, isValidFavoriteAdId } from './favoriteAdId';
export { shouldMergePaymoBeforePinToggle } from './favoritePinPolicy';
export type { FavoriteListingCardLike } from './listingCardPaymo';
export { buildPaymosItemFromListingCard } from './listingCardPaymo';
export type { HybridFavoritePaymoSnapshot } from './hybridPaymoSnapshot';
export { buildPaymosItemFromHybridSnapshot } from './hybridPaymoSnapshot';
export type { SimilarListingPaymoInput } from './similarListingPaymo';
export { buildPaymosItemFromSimilarListingRow } from './similarListingPaymo';
