import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';

import { favoritesApi, FAVORITES_LIST_QUERY_KEY } from '@/api/ads';
import { useAppCore } from '@/core/react/AppCoreProvider';
import { useAuth } from '@/navigation/auth/AuthContext';

import { reconcilePinnedFavoritesWithServer } from './reconcilePinnedFavoritesWithServer';

/**
 * После входа в сессию: prefetch списка избранного в React Query + сверка закреплённых в MMKV с сервером.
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

    void (async () => {
      try {
        await queryClient.prefetchQuery({
          queryKey: FAVORITES_LIST_QUERY_KEY,
          queryFn: () => favoritesApi.listFavorites(),
        });
      } catch {
        // прогрев best-effort
      }
      const ids = dataStore.getSnapshot().famous.pinnedPaymosIds;
      await reconcilePinnedFavoritesWithServer({ dataStore, queryClient, adIds: ids });
    })();
  }, [dataStore, isSignedIn, queryClient]);

  return null;
}
