import { View } from '@/components/Themed';
import React from 'react';
import { FlatList, RefreshControl } from 'react-native';
import { useLingui } from '@lingui/react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Pressable } from 'react-native';
import { Typography } from '@/components/Typography';
import type { FavoritesViewModel } from '../Favorites.types';
import { FavoriteCard } from './FavoriteCard';
import { favoritesContentStyles as styles } from './FavoritesContent.styles';
import { FavoritesEmptyState } from './FavoritesEmptyState';
import { SavedSearchCard } from './SavedSearchCard';

export const WrapperFlatList = ({
  vm,
  onToggleLike,
  onPressFavoriteItem,
  onRemoveSavedSearch,
  onClearSavedSearches,
  onPressSavedSearch,
  onRefreshFavorites,
  refreshingFavorites,
  footerSpace,
}: {
  vm: FavoritesViewModel;
  onToggleLike: (id: string) => void;
  onPressFavoriteItem: (id: string) => void;
  onRemoveSavedSearch: (query: string) => void;
  onClearSavedSearches: () => void;
  onPressSavedSearch: (queryKey: string) => void;
  onRefreshFavorites?: () => void;
  refreshingFavorites?: boolean;
  footerSpace: StyleProp<ViewStyle>;
}) => {
  const { i18n } = useLingui();

  if (vm.activeTab === 'favorites') {
    if (vm.favoriteItems.length === 0) {
      return (
        <FavoritesEmptyState
          title={vm.emptyFavoritesTitle}
          subtitle={vm.emptyFavoritesSubtitle}
          icon={{ ios: 'doc.text.magnifyingglass', android: 'find_in_page', web: 'find_in_page' }}
        />
      );
    }
    return (
      <FlatList
        key='favorites-grid'
        extraData={i18n.locale}
        data={vm.favoriteItems}
        keyExtractor={(x) => x.id}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          onRefreshFavorites ? (
            <RefreshControl refreshing={Boolean(refreshingFavorites)} onRefresh={onRefreshFavorites} />
          ) : undefined
        }
        renderItem={({ item }) => (
          <FavoriteCard item={item} onToggleLike={onToggleLike} onPress={() => onPressFavoriteItem(item.id)} />
        )}
        ListFooterComponent={<View style={footerSpace} />}
      />
    );
  }

  if (vm.savedSearchItems.length === 0) {
    return (
      <FavoritesEmptyState
        title={vm.emptySavedSearchesTitle}
        subtitle={vm.emptySavedSearchesSubtitle}
        icon={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
      />
    );
  }

  return (
    <FlatList
      key='saved-searches-list'
      extraData={i18n.locale}
      data={vm.savedSearchItems}
      keyExtractor={(x) => x.id}
      contentContainerStyle={styles.savedContent}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <SavedSearchCard item={item} onRemove={onRemoveSavedSearch} onPress={onPressSavedSearch} />
      )}
      ListFooterComponent={
        <View style={styles.footer}>
          <Pressable
            accessibilityRole='button'
            style={styles.clearButton}
            onPress={onClearSavedSearches}
            testID='saved-search-clear-all'
          >
            <Typography variant='button' weight='semibold' style={styles.clearButtonText}>
              {vm.clearFiltersLabel}
            </Typography>
          </Pressable>
          <View style={footerSpace} />
        </View>
      }
    />
  );
};
