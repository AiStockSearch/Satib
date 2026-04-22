import type React from 'react';
import type { SymbolView } from 'expo-symbols';
import type { AdLocationSnapshotDto } from '@/api/ads/ads.types';

export type SymbolViewName = React.ComponentProps<typeof SymbolView>['name'];

export type FavoritesTabKey = 'favorites' | 'savedSearches';

export type FavoriteCardVM = {
  id: string;
  imageUri: string;
  images?: string[];
  priceText: string;
  priceKind?: 'fixed' | 'negotiable' | 'exchange' | 'free';
  title: string;
  subtitle: string;
  addressText?: string;
  badge?: string;
  promotionToneKey?: 'neutral' | 'active' | 'caution' | 'success';
  promotionCodes?: string[];
  locationSnapshot?: AdLocationSnapshotDto;
  isLiked: boolean;
};

export type SavedSearchVM = {
  id: string;
  sourceQuery: string;
  query: string;
  categoryLabel: string;
  categoryPath: string;
  sortByLabel: string;
  sortLabel: string;
  resultBadgeText: string;
  resultBadgeTone: 'success' | 'muted';
  emailNotifyLabel: string;
  emailEnabled: boolean;
};

export type FavoritesViewModel = {
  headerTitle: string;
  tabs: Array<{ key: FavoritesTabKey; label: string; count: number }>;
  activeTab: FavoritesTabKey;
  favoriteItems: FavoriteCardVM[];
  savedSearchItems: SavedSearchVM[];
  clearFiltersLabel: string;
  emptyFavoritesTitle: string;
  emptyFavoritesSubtitle: string;
  emptySavedSearchesTitle: string;
  emptySavedSearchesSubtitle: string;
};

export type FavoritesHandlers = {
  onSelectTab: (key: FavoritesTabKey) => void;
  onToggleLike: (id: string) => void;
  onPressFavoriteItem: (id: string) => void;
  onRemoveSavedSearch: (query: string) => void;
  onClearSavedSearches: () => void;
  /** Тап по карточке сохранённого поиска (не по крестику) — открыть действия «Применить» / «Редактировать». */
  onPressSavedSearch: (queryKey: string) => void;
  /** Pull-to-refresh списка избранного (серверный GET). */
  onRefreshFavorites?: () => void;
  refreshingFavorites?: boolean;
};

