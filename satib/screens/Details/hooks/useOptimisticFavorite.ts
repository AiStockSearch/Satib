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
    const safeItemId = itemId.trim();
    if (!safeItemId) return;
    const next = !effectiveIsFavorite;
    setFavoriteOptimistic(next);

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
  }, [effectiveIsFavorite, itemId, onFavoriteToggleError, queryClient]);

  return {
    isFavorite: effectiveIsFavorite,
    onPressFavorite,
  };
}

