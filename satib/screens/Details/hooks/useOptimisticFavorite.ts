import { useCallback, useState } from 'react';
import type { QueryClient } from '@tanstack/react-query';

import type { AdDetailsResponseDto } from '@/api/ads';
import { favoritesApi } from '@/api/ads';

type Params = {
  queryClient: QueryClient;
  itemId: string;
  isFavorite: boolean;
  onFavoriteToggleError?: () => void;
};

export function useOptimisticFavorite({ queryClient, itemId, isFavorite, onFavoriteToggleError }: Params) {
  const [favoriteOptimistic, setFavoriteOptimistic] = useState<boolean | null>(null);
  const effectiveIsFavorite = favoriteOptimistic ?? isFavorite;

  const onPressFavorite = useCallback(() => {
    if (!itemId.trim()) return;
    const next = !effectiveIsFavorite;
    setFavoriteOptimistic(next);

    const action = next ? favoritesApi.add : favoritesApi.remove;
    void action(itemId)
      .then(() => {
        setFavoriteOptimistic(null);
        queryClient.setQueryData<{ isFavorite: boolean }>(['ads', 'favorites', 'check', itemId], {
          isFavorite: next,
        });
        queryClient.setQueryData<AdDetailsResponseDto>(['ads', 'details', itemId], (prev) =>
          prev ? { ...prev, isFavorite: next } : prev
        );
      })
      .catch(() => {
        setFavoriteOptimistic(null);
        onFavoriteToggleError?.();
      });
  }, [effectiveIsFavorite, itemId, onFavoriteToggleError, queryClient]);

  return {
    isFavorite: effectiveIsFavorite,
    onPressFavorite,
  };
}

