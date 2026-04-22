import { useCallback } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import { adsApi } from '@/api/ads';
import type { AdDetailsResponseDto } from '@/api/ads/ads.types';

const STALE_MS = 60_000;
const RETRY = 1;

export type UseDetailsMapCardResult = {
  card: AdDetailsResponseDto | undefined;
  isLoading: boolean;
  error: Error | null;
  refetch: ReturnType<typeof useQuery<AdDetailsResponseDto, Error>>['refetch'];
  prefetchCard: (id: string) => Promise<void>;
};

function adDetailsMapCardQueryOptions(id: string) {
  return {
    queryKey: ['ads', 'details', id] as const,
    queryFn: () => adsApi.getAdDetails(id),
    staleTime: STALE_MS,
    retry: RETRY,
  };
}

export function useDetailsMapCard(selectedId: string | null): UseDetailsMapCardResult {
  const queryClient = useQueryClient();

  const query = useQuery<AdDetailsResponseDto, Error>({
    queryKey: ['ads', 'details', selectedId],
    queryFn: () => adsApi.getAdDetails(selectedId!),
    enabled: Boolean(selectedId),
    staleTime: STALE_MS,
    retry: RETRY,
  });

  const prefetchCard = useCallback(
    async (id: string) => {
      if (!id) return;
      await queryClient.prefetchQuery(adDetailsMapCardQueryOptions(id));
    },
    [queryClient],
  );

  return {
    card: query.data,
    isLoading: query.isLoading,
    error: query.error ?? null,
    refetch: query.refetch,
    prefetchCard,
  };
}
