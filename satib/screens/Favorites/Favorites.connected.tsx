import React, { useCallback, useMemo, useState } from 'react';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';

import { FavoritesView } from './Favorites.screen';
import type { FavoriteCardVM, FavoritesTabKey, FavoritesViewModel, SavedSearchVM } from './Favorites.types';

export function FavoritesScreen() {
  const { i18n } = useLingui();
  const [activeTab, setActiveTab] = useState<FavoritesTabKey>('favorites');

  const onSelectTab = useCallback((key: FavoritesTabKey) => setActiveTab(key), []);
  const onToggleLike = useCallback((_id: string) => {}, []);

  // Сейчас делаем empty-state под макеты; позже заменим на реальные данные.
  const favorites = useMemo<FavoriteCardVM[]>(() => [], []);
  const savedSearches = useMemo<SavedSearchVM[]>(() => [], []);

  const vm = useMemo<FavoritesViewModel>(() => {
    const tabs = [
      { key: 'favorites' as const, label: i18n._(t`Избранное`), count: favorites.length },
      { key: 'savedSearches' as const, label: i18n._(t`Сохраненные поиски`), count: savedSearches.length },
    ];

    return {
      headerTitle: i18n._(t`Избранное`),
      tabs,
      activeTab,
      favoriteItems: favorites,
      savedSearchItems: savedSearches,
      clearFiltersLabel: i18n._(t`Очистить параметры поиска`),
      emptyFavoritesTitle: i18n._(t`У вас пока нет избранных`),
      emptyFavoritesSubtitle: i18n._(
        t`Нажмите ♡ на объявлении, которое вас заинтересовало, и мы сохраним его здесь`
      ),
      emptySavedSearchesTitle: i18n._(t`У вас пока нет сохранённых поисков`),
      emptySavedSearchesSubtitle: i18n._(
        t`Сохраните поиск, чтобы быстро возвращаться к параметрам и получать обновления`
      ),
    };
  }, [activeTab, favorites, i18n, savedSearches]);

  return <FavoritesView vm={vm} onSelectTab={onSelectTab} onToggleLike={onToggleLike} />;
}

