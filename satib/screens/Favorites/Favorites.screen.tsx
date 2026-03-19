import React from 'react';

import { FavoritesContent } from './components/FavoritesContent';
import type { FavoritesTabKey, FavoritesViewModel } from './Favorites.types';

export type FavoritesViewProps = {
  vm: FavoritesViewModel;
  onSelectTab: (key: FavoritesTabKey) => void;
  onToggleLike: (id: string) => void;
};

export function FavoritesView(props: FavoritesViewProps) {
  return <FavoritesContent {...props} />;
}

