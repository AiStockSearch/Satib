import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';

import { famousResetFavoritesLocal } from '@/core/datastore/actions';
import { useAppCore } from '@/core/react/AppCoreProvider';
import { useAuth } from '@/navigation/auth/AuthContext';

import { useFavoriteRemoteSync } from './FavoriteRemoteSyncContext';

/**
 * При sign-out: полный сброс React Query (спека C) + очистка Famous pins/paymos в MMKV + остановка очереди remote sync.
 */
export function FavoriteAuthSessionCleanup(): null {
  const { isSignedIn } = useAuth();
  const queryClient = useQueryClient();
  const { dataStore } = useAppCore();
  const remoteSync = useFavoriteRemoteSync();
  const disposeRef = useRef(remoteSync.dispose);
  disposeRef.current = remoteSync.dispose;
  const wasSignedInRef = useRef(false);

  useEffect(() => {
    if (wasSignedInRef.current && !isSignedIn) {
      queryClient.clear();
      dataStore.dispatch(famousResetFavoritesLocal());
      disposeRef.current();
    }
    wasSignedInRef.current = isSignedIn;
  }, [dataStore, isSignedIn, queryClient]);

  return null;
}
