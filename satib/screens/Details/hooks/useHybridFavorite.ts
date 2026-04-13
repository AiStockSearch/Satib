import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { QueryClient } from '@tanstack/react-query';

import { useEventBusListener } from '@/core/react/AppCoreProvider';
import { useFamous } from '@/core/react/contexts/FamousContext';
import { useFavoriteCommands, type HybridFavoritePaymoSnapshot } from '@/features/favorites';

export type { HybridFavoritePaymoSnapshot };

type Params = {
  queryClient: QueryClient;
  itemId: string;
  /**
   * Server-sourced favorite state (query or details dto).
   * Used only as fallback when local famous state is empty/unknown.
   */
  serverIsFavorite: boolean;
  onFavoriteToggleError?: () => void;
  /**
   * When false, we only toggle local Famous state (offline/local-only mode).
   * When true, we additionally sync to backend best-effort (no rollback).
   */
  enableServerSync?: boolean;
  /**
   * При добавлении в избранное — слить в Famous `paymos`, иначе вкладка «Избранное» не покажет карточку
   * (там список = пересечение pinned ∩ paymos).
   */
  getPaymoSnapshot?: () => HybridFavoritePaymoSnapshot | null;
};

export function useHybridFavorite({
  queryClient,
  itemId,
  serverIsFavorite,
  onFavoriteToggleError,
  enableServerSync = true,
  getPaymoSnapshot,
}: Params) {
  const safeItemId = itemId.trim();
  const { state: famousState } = useFamous();
  const { toggleFavoriteFromHybridDetails, flushFavoriteRemoteSyncNow } = useFavoriteCommands();
  const [favoriteOptimistic, setFavoriteOptimistic] = useState<boolean | null>(null);

  const isFavoriteLocal = useMemo(() => {
    if (!safeItemId) return false;
    return famousState.pinnedPaymosIds.includes(safeItemId);
  }, [famousState.pinnedPaymosIds, safeItemId]);

  // Local-first SoT for UI:
  // - optimistic tap feedback wins
  // - then local Famous pinned state (persisted in MMKV)
  // - server state is NOT a source of truth for UI (only for best-effort sync / cache warmup)
  const effectiveIsFavorite = favoriteOptimistic ?? isFavoriteLocal;

  useEventBusListener(
    'favorites:remote_sync_settled',
    React.useCallback(
      (payload) => {
        if (payload.adId === safeItemId) setFavoriteOptimistic(null);
      },
      [safeItemId]
    )
  );

  useEventBusListener(
    'favorites:remote_sync_failed',
    React.useCallback(
      (payload) => {
        if (payload.adId === safeItemId) {
          setFavoriteOptimistic(null);
          onFavoriteToggleError?.();
        }
      },
      [onFavoriteToggleError, safeItemId]
    )
  );

  const onPressFavorite = useCallback(() => {
    if (!safeItemId) return;

    const next = !effectiveIsFavorite;
    setFavoriteOptimistic(next);

    toggleFavoriteFromHybridDetails(safeItemId, getPaymoSnapshot, {
      skipEnqueue: !enableServerSync,
    });
  }, [
    effectiveIsFavorite,
    enableServerSync,
    getPaymoSnapshot,
    safeItemId,
    toggleFavoriteFromHybridDetails,
  ]);

  useEffect(() => {
    return () => {
      if (!safeItemId || !enableServerSync) return;
      flushFavoriteRemoteSyncNow(safeItemId);
    };
  }, [enableServerSync, flushFavoriteRemoteSyncNow, safeItemId]);

  // Keep server state “warm” in caches (used by other consumers) without affecting UI truth.
  // This also helps avoid flicker when navigating back/forward across Details.
  React.useEffect(() => {
    if (!safeItemId) return;
    queryClient.setQueryData<{ isFavorite: boolean }>(['ads', 'favorites', 'check', safeItemId], {
      isFavorite: serverIsFavorite,
    });
  }, [queryClient, safeItemId, serverIsFavorite]);

  return {
    isFavorite: effectiveIsFavorite,
    onPressFavorite,
  };
}
