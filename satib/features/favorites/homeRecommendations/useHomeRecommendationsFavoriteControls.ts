import { useMemo } from 'react';

import { uiLogInfo } from '@/core/logger';
import { useFamous } from '@/core/react/contexts/FamousContext';
import { useFavoriteCommands } from '@/features/favorites/react/useFavoriteCommands';

import type { HomeRecommendationsFavoriteControls } from './homeRecommendationsFavoriteControls.types';

type Params = Readonly<{
  addFavoriteA11yLabel: string;
  removeFavoriteA11yLabel: string;
  /** When set, emits `ui.action` with `actionId: home.favorite.toggle` (e.g. Home screen). */
  favoriteToggleAnalytics?: Readonly<{
    screen: string;
    target?: string;
  }>;
}>;

export function useHomeRecommendationsFavoriteControls({
  addFavoriteA11yLabel,
  removeFavoriteA11yLabel,
  favoriteToggleAnalytics,
}: Params): HomeRecommendationsFavoriteControls {
  const { state } = useFamous();
  const { toggleFavoriteFromListingCard } = useFavoriteCommands();

  const pinnedSet = useMemo(
    () => new Set(state.pinnedPaymosIds.map((id) => id.trim())),
    [state.pinnedPaymosIds],
  );

  return useMemo(
    () => ({
      isPinned: (adId: string) => pinnedSet.has(adId.trim()),
      onToggle: (item) => {
        const id = item.id.trim();
        if (!id.length) return;
        if (favoriteToggleAnalytics) {
          uiLogInfo('ui.action', {
            actionId: 'home.favorite.toggle',
            screen: favoriteToggleAnalytics.screen,
            target: favoriteToggleAnalytics.target ?? 'FavoriteButton',
            itemId: id,
          });
        }
        toggleFavoriteFromListingCard(item);
      },
      addFavoriteA11yLabel,
      removeFavoriteA11yLabel,
      pinnedListSignature: state.pinnedPaymosIds.join(','),
    }),
    [
      addFavoriteA11yLabel,
      favoriteToggleAnalytics,
      removeFavoriteA11yLabel,
      pinnedSet,
      state.pinnedPaymosIds,
      toggleFavoriteFromListingCard,
    ],
  );
}
