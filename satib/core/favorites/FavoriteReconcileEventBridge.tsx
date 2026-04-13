import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';

import { useAppCore, useEventBusListener } from '@/core/react/AppCoreProvider';

import { reconcilePinnedFavoritesWithServer } from './reconcilePinnedFavoritesWithServer';

/**
 * Слушает `favorites:reconcile_request` (в т.ч. после маршрутизации пуша в PushRouter).
 * Без `adIds` — reconcile по всем закреплённым id в DataStore.
 */
export function FavoriteReconcileEventBridge(): null {
  const { dataStore } = useAppCore();
  const queryClient = useQueryClient();

  useEventBusListener(
    'favorites:reconcile_request',
    useCallback(
      (payload) => {
        const fromPayload = payload?.adIds?.length ? payload.adIds : undefined;
        const adIds = fromPayload?.length
          ? fromPayload
          : dataStore.getSnapshot().famous.pinnedPaymosIds;
        if (!adIds.length) return;
        void reconcilePinnedFavoritesWithServer({ dataStore, queryClient, adIds });
      },
      [dataStore, queryClient]
    )
  );

  return null;
}
