import React, { memo } from 'react';
import { useTheme } from '@shopify/restyle';

import { View } from '@/components/Themed';
import { withRuntimeSafeBlock } from '@/core/runtime';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';

import type { FavoritesViewProps } from '../Favorites.screen';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FavoritesHeader } from './FavoritesHeader';
import { FavoritesTabs } from './FavoritesTabs';
import { WrapperFlatList } from './WrapperFlatList';
import { favoritesContentStyles as styles } from './FavoritesContent.styles';
import { colors as colorsConstants } from '@/constants/Colors';

const FavoritesContentBase = memo(function FavoritesContent({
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
  const footerSpace = { height: vs(34) + insets.bottom, backgroundColor: colorsConstants.mainColor.background };

  return (
    <View
      style={[styles.screen, { backgroundColor: colorsConstants.mainColor.background, paddingTop: insets.top }]}
    >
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

export const FavoritesContent = withRuntimeSafeBlock(FavoritesContentBase, {
  blockName: 'FavoritesContent',
});
