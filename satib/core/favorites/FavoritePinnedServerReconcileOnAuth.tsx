import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';

import { useAppCore } from '@/core/react/AppCoreProvider';
import { useAuth } from '@/navigation/auth/AuthContext';

import { reconcilePinnedFavoritesWithServer } from './reconcilePinnedFavoritesWithServer';

/**
 * После входа в сессию: сверка закреплённых в MMKV с сервером (арбитр).
 * Повтор при следующем signIn после signOut.
 */
export function FavoritePinnedServerReconcileOnAuth(): null {
  const { isSignedIn } = useAuth();
  const { dataStore } = useAppCore();
  const queryClient = useQueryClient();
  const ranForSessionRef = useRef(false);

  useEffect(() => {
    if (!isSignedIn) {
      ranForSessionRef.current = false;
      return;
    }
    if (ranForSessionRef.current) return;
    ranForSessionRef.current = true;

    const ids = dataStore.getSnapshot().famous.pinnedPaymosIds;
    void reconcilePinnedFavoritesWithServer({ dataStore, queryClient, adIds: ids });
  }, [dataStore, isSignedIn, queryClient]);

  return null;
}
