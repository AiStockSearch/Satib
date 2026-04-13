import type { QueryClient } from '@tanstack/react-query';

import type { AdDetailsResponseDto } from '@/api/ads';
import { famousSetPinnedPaymosExplicit } from '@/core/datastore/actions';
import type { IDataStore } from '@/core/datastore/DataStore';

/**
 * После успешного fetch/check мутации избранного: сервер — арбитр для этого объявления.
 * Обновляет DataStore (MMKV) и кэш React Query для check/details.
 */
export function applyFavoriteServerTruth(params: {
  dataStore: IDataStore;
  queryClient: QueryClient;
  adId: string;
  isFavorite: boolean;
}): void {
  const { dataStore, queryClient, adId, isFavorite } = params;
  if (!adId.trim()) return;
  dataStore.dispatch(famousSetPinnedPaymosExplicit(adId, isFavorite));
  queryClient.setQueryData<{ isFavorite: boolean }>(['ads', 'favorites', 'check', adId], {
    isFavorite,
  });
  queryClient.setQueryData<AdDetailsResponseDto>(['ads', 'details', adId], (prev) =>
    prev ? { ...prev, isFavorite } : prev
  );
}
