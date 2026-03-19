import { View } from '@/components/Themed';
import React from 'react';
import { FlatList } from 'react-native';
import { FavoritesViewModel } from '../Favorites.types';
import { FavoriteCard } from './FavoriteCard';
import { styles } from './FavoritesContent';
import { FavoritesEmptyState } from './FavoritesEmptyState';
import { SavedSearchCard } from './SavedSearchCard';

export const WrapperFlatList = ({ vm, onToggleLike, footerSpace }: { vm: FavoritesViewModel; onToggleLike: (id: string) => void; footerSpace: StyleProp<ViewStyle>; }) => {
  if (vm.activeTab === 'favorites') {
    if (vm.favoriteItems.length === 0) {
      return (
        <FavoritesEmptyState
          title={vm.emptyFavoritesTitle}
          subtitle={vm.emptyFavoritesSubtitle}
          icon={{ ios: 'doc.text.magnifyingglass', android: 'find_in_page', web: 'find_in_page' }} />
      );
    }
    return (
      <FlatList
        key='favorites-grid'
        data={vm.favoriteItems}
        keyExtractor={(x) => x.id}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <FavoriteCard item={item} onToggleLike={onToggleLike} />}
        ListFooterComponent={<View style={footerSpace} />} />);
  }
  if (vm.savedSearchItems.length === 0) {
    return (
      <FavoritesEmptyState
        title={vm.emptySavedSearchesTitle}
        subtitle={vm.emptySavedSearchesSubtitle}
        icon={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} />
    );
  }
  return (
    <FlatList
      key='saved-searches-list'
      data={vm.savedSearchItems}
      keyExtractor={(x) => x.id}
      contentContainerStyle={styles.savedContent}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => <SavedSearchCard item={item} />}
      ListFooterComponent={<View style={footerSpace} />} />);
};
