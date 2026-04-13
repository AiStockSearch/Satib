import React, { memo } from 'react';

import { View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { vs } from '@/utils/scale';

import type { FavoritesViewProps } from '../Favorites.screen';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FavoritesHeader } from './FavoritesHeader';
import { FavoritesTabs } from './FavoritesTabs';
import { WrapperFlatList } from './WrapperFlatList';
import { favoritesContentStyles as styles } from './FavoritesContent.styles';


export const FavoritesContent = memo(function FavoritesContent({
  vm,
  onSelectTab,
  onToggleLike,
  onPressFavoriteItem,
  onRemoveSavedSearch,
  onClearSavedSearches,
  onPressSavedSearch,
  onRefreshFavorites,
  refreshingFavorites,
}: FavoritesViewProps) {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const bg = Colors[scheme].background;
  const footerSpace = { height: vs(34) + insets.bottom };

  return (
    <View style={[styles.screen, { backgroundColor: bg, paddingTop: insets.top }]}>
      <FavoritesHeader title={vm.headerTitle} />
      <FavoritesTabs tabs={vm.tabs} activeTab={vm.activeTab} onSelectTab={onSelectTab} />
      <WrapperFlatList
        vm={vm}
        onToggleLike={onToggleLike}
        onPressFavoriteItem={onPressFavoriteItem}
        onRemoveSavedSearch={onRemoveSavedSearch}
        onClearSavedSearches={onClearSavedSearches}
        onPressSavedSearch={onPressSavedSearch}
        onRefreshFavorites={onRefreshFavorites}
        refreshingFavorites={refreshingFavorites}
        footerSpace={footerSpace}
      />
    </View>
  );
});
