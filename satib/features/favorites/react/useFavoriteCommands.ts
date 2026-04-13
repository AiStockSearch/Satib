import { useCallback, useMemo } from 'react';

import { useFavoriteRemoteSync } from '@/core/favorites/FavoriteRemoteSyncContext';
import { useFamous } from '@/core/react/contexts/FamousContext';

import {
  buildPaymosItemFromHybridSnapshot,
  buildPaymosItemFromListingCard,
  buildPaymosItemFromSimilarListingRow,
  isValidFavoriteAdId,
  normalizeFavoriteAdId,
  shouldMergePaymoBeforePinToggle,
  type FavoriteListingCardLike,
  type HybridFavoritePaymoSnapshot,
  type SimilarListingPaymoInput,
} from '../domain';

export type FavoriteHybridToggleOptions = Readonly<{
  /** Не вызывать `enqueue` (локальный режим `useHybridFavorite`). */
  skipEnqueue?: boolean;
}>;

export type FavoriteCommands = Readonly<{
  /** Только Famous toggle + enqueue (экран «Избранное» и др.). */
  togglePinnedWithRemoteSync: (adId: string) => void;
  /** Рекомендации Home / HomeSubcategories: merge при первом pin + toggle + enqueue. */
  toggleFavoriteFromListingCard: (item: FavoriteListingCardLike) => void;
  /** Похожие на Details: merge при pin + toggle + enqueue. */
  toggleFavoriteFromSimilarRow: (row: SimilarListingPaymoInput) => void;
  /**
   * Details (основное объявление): merge из снимка при первом pin + toggle + enqueue.
   * `getPaymoSnapshot` вызывается только при необходимости merge.
   */
  toggleFavoriteFromHybridDetails: (
    adId: string,
    getPaymoSnapshot?: () => HybridFavoritePaymoSnapshot | null,
    opts?: FavoriteHybridToggleOptions
  ) => void;
  /** Сброс debounce и немедленный sync (размонт Details / уход с экрана). */
  flushFavoriteRemoteSyncNow: (adId: string) => void;
}>;

export function useFavoriteCommands(): FavoriteCommands {
  const { state, actions } = useFamous();
  const { enqueue, flushNow } = useFavoriteRemoteSync();

  const togglePinnedWithRemoteSync = useCallback(
    (adId: string) => {
      const id = normalizeFavoriteAdId(adId);
      if (!isValidFavoriteAdId(id)) return;
      actions.togglePinnedPaymosId(id);
      enqueue(id);
    },
    [actions, enqueue]
  );

  const toggleFavoriteFromListingCard = useCallback(
    (item: FavoriteListingCardLike) => {
      const id = normalizeFavoriteAdId(item.id);
      if (!isValidFavoriteAdId(id)) return;
      const pinned = state.pinnedPaymosIds.includes(id);
      if (shouldMergePaymoBeforePinToggle(pinned)) {
        actions.mergePaymos([buildPaymosItemFromListingCard(item)]);
      }
      actions.togglePinnedPaymosId(id);
      enqueue(id);
    },
    [actions, enqueue, state.pinnedPaymosIds]
  );

  const toggleFavoriteFromSimilarRow = useCallback(
    (row: SimilarListingPaymoInput) => {
      const id = normalizeFavoriteAdId(row.id);
      if (!isValidFavoriteAdId(id)) return;
      const pinned = state.pinnedPaymosIds.includes(id);
      if (shouldMergePaymoBeforePinToggle(pinned)) {
        actions.mergePaymos([buildPaymosItemFromSimilarListingRow(row)]);
      }
      actions.togglePinnedPaymosId(id);
      enqueue(id);
    },
    [actions, enqueue, state.pinnedPaymosIds]
  );

  const toggleFavoriteFromHybridDetails = useCallback(
    (
      adId: string,
      getPaymoSnapshot?: () => HybridFavoritePaymoSnapshot | null,
      opts?: FavoriteHybridToggleOptions
    ) => {
      const id = normalizeFavoriteAdId(adId);
      if (!isValidFavoriteAdId(id)) return;
      const pinned = state.pinnedPaymosIds.includes(id);
      if (shouldMergePaymoBeforePinToggle(pinned) && getPaymoSnapshot) {
        const snap = getPaymoSnapshot();
        if (snap) {
          actions.mergePaymos([buildPaymosItemFromHybridSnapshot(id, snap)]);
        }
      }
      actions.togglePinnedPaymosId(id);
      if (opts?.skipEnqueue !== true) {
        enqueue(id);
      }
    },
    [actions, enqueue, state.pinnedPaymosIds]
  );

  const flushFavoriteRemoteSyncNow = useCallback(
    (adId: string) => {
      const id = normalizeFavoriteAdId(adId);
      if (!isValidFavoriteAdId(id)) return;
      flushNow(id);
    },
    [flushNow]
  );

  return useMemo(
    () =>
      Object.freeze({
        togglePinnedWithRemoteSync,
        toggleFavoriteFromListingCard,
        toggleFavoriteFromSimilarRow,
        toggleFavoriteFromHybridDetails,
        flushFavoriteRemoteSyncNow,
      }),
    [
      flushFavoriteRemoteSyncNow,
      toggleFavoriteFromHybridDetails,
      toggleFavoriteFromListingCard,
      toggleFavoriteFromSimilarRow,
      togglePinnedWithRemoteSync,
    ]
  );
}
