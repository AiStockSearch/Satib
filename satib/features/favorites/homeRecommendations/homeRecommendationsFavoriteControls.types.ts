import type { FavoriteListingCardLike } from '../domain';

export type HomeRecommendationsFavoriteControls = {
  isPinned: (adId: string) => boolean;
  onToggle: (item: FavoriteListingCardLike) => void;
  addFavoriteA11yLabel: string;
  removeFavoriteA11yLabel: string;
  pinnedListSignature: string;
};
