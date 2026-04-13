import { useQueryClient } from '@tanstack/react-query';
import React, { createContext, useContext, useEffect, useMemo } from 'react';

import { favoritesApi } from '@/api/ads';
import { useAppCore } from '@/core/react/AppCoreProvider';
import { createFavoritesModule } from '@/features/favorites/createFavoritesModule';

import type { FavoriteRemoteSync } from './favoriteRemoteSync';

const FavoriteRemoteSyncContext = createContext<FavoriteRemoteSync | null>(null);

export function FavoriteRemoteSyncProvider({ children }: { children: React.ReactNode }) {
  const { dataStore, eventBus } = useAppCore();
  const queryClient = useQueryClient();
  const module = useMemo(
    () => createFavoritesModule({ dataStore, eventBus, queryClient, api: favoritesApi }),
    [dataStore, eventBus, queryClient]
  );

  const sync: FavoriteRemoteSync = useMemo(
    () => ({
      enqueue: (adId) => module.remoteSync.enqueue(adId),
      flushNow: (adId) => module.remoteSync.flushNow(adId),
      dispose: () => module.dispose(),
    }),
    [module]
  );

  useEffect(() => () => module.dispose(), [module]);

  return (
    <FavoriteRemoteSyncContext.Provider value={sync}>{children}</FavoriteRemoteSyncContext.Provider>
  );
}

export function useFavoriteRemoteSync(): FavoriteRemoteSync {
  const ctx = useContext(FavoriteRemoteSyncContext);
  if (!ctx) throw new Error('FavoriteRemoteSyncProvider is missing');
  return ctx;
}
