import { useMemo } from 'react';

import { useFamous } from '@/core/react/contexts/FamousContext';

/** Локальное количество закреплённых объявлений (для бейджа таба и др.). */
export function useFavoritePinnedCount(): number {
  const { state } = useFamous();
  return useMemo(() => state.pinnedPaymosIds.length, [state.pinnedPaymosIds]);
}
