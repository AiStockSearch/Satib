import React, { useCallback, useMemo, useState } from 'react';
import type { QueryClient } from '@tanstack/react-query';

import type { AdDetailsResponseDto } from '@/api/ads';
import { favoritesApi } from '@/api/ads';
import { useFamous } from '@/core/react/contexts/FamousContext';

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
};

export function useHybridFavorite({
  queryClient,
  itemId,
  serverIsFavorite,
  onFavoriteToggleError,
  enableServerSync = true,
}: Params) {
  const safeItemId = itemId.trim();
  const { state: famousState, actions: famousActions } = useFamous();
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

  const onPressFavorite = useCallback(() => {
    if (!safeItemId) return;

    const next = !effectiveIsFavorite;
    setFavoriteOptimistic(next);

    // Local-first: toggle immediately and persist via DataStore/MMKV.
    famousActions.togglePinnedPaymosId(safeItemId);

    if (!enableServerSync) return;

    const action = next ? favoritesApi.add : favoritesApi.remove;
    void action(safeItemId)
      .then(() => {
        setFavoriteOptimistic(null);
        queryClient.setQueryData<{ isFavorite: boolean }>(['ads', 'favorites', 'check', safeItemId], {
          isFavorite: next,
        });
        queryClient.setQueryData<AdDetailsResponseDto>(['ads', 'details', safeItemId], (prev) =>
          prev ? { ...prev, isFavorite: next } : prev
        );
      })
      .catch(() => {
        setFavoriteOptimistic(null);
        onFavoriteToggleError?.();
      });
  }, [
    effectiveIsFavorite,
    enableServerSync,
    famousActions,
    onFavoriteToggleError,
    queryClient,
    safeItemId,
  ]);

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

