import { useMemo } from 'react';

import { useFamous } from '@/core/react/contexts/FamousContext';

import { isValidFavoriteAdId, normalizeFavoriteAdId } from '../domain';

export function useFavoriteIsPinned(adId: string): boolean {
  const { state } = useFamous();
  const normalized = normalizeFavoriteAdId(adId);
  return useMemo(() => {
    if (!isValidFavoriteAdId(normalized)) return false;
    return state.pinnedPaymosIds.includes(normalized);
  }, [normalized, state.pinnedPaymosIds]);
}
