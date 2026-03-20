import React from 'react';

import { FavoritesContent } from './components/FavoritesContent';
import type { FavoritesHandlers, FavoritesViewModel } from './Favorites.types';

export type FavoritesViewProps = {
  vm: FavoritesViewModel;
} & FavoritesHandlers;

export function FavoritesView(props: FavoritesViewProps) {
  return <FavoritesContent {...props} />;
}

