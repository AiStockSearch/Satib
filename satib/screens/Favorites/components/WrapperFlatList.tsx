import { View } from '@/components/Themed';
import React, { useMemo } from 'react';
import { FlatList, RefreshControl } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useLingui } from '@lingui/react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Pressable } from 'react-native';
import { Typography } from '@/components/Typography';
import { HomeOfferCardGrid } from '@/components/Molecules/HomeOfferCard';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { splitCategoriesByParity } from '@/screens/Home/domain/splitCategoriesByParity';
import type { AppRestyleTheme } from '@/theme';
import type { FavoritesViewModel } from '../Favorites.types';
import type { FavoriteCardVM } from '../Favorites.types';
import { favoritesContentStyles as styles } from './FavoritesContent.styles';
import { FavoritesEmptyState } from './FavoritesEmptyState';
import { SavedSearchCard } from './SavedSearchCard';

function mapFavoriteToHomeItem(item: FavoriteCardVM): HomeSectionItem {
  return {
    id: item.id,
    title: item.title,
    subtitle: item.subtitle,
    priceText: item.priceText,
    priceKind: item.priceKind ?? 'fixed',
    currencyCode: '',
    image: item.imageUri ? { uri: item.imageUri } : undefined,
    badge: item.badge,
    promotionCodes: item.promotionCodes ?? [],
  };
}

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
  const theme = useTheme<AppRestyleTheme>();
  const listBackgroundStyle = { backgroundColor: theme.colors.backgroundSurface } as const;
  const parityFavoriteItems = useMemo(() => {
    const rows = splitCategoriesByParity(vm.favoriteItems);
    return [...rows.topRow, ...rows.bottomRow];
  }, [vm.favoriteItems]);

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
        style={listBackgroundStyle}
        extraData={i18n.locale}
        data={parityFavoriteItems}
        keyExtractor={(x) => x.id}
        numColumns={2}
        columnWrapperStyle={styles.homeLikeGridColumn}
        contentContainerStyle={styles.homeLikeGridContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          onRefreshFavorites ? (
            <RefreshControl refreshing={Boolean(refreshingFavorites)} onRefresh={onRefreshFavorites} />
          ) : undefined
        }
        renderItem={({ item }) => {
          const homeItem = mapFavoriteToHomeItem(item);
          return (
            <HomeOfferCardGrid
              item={homeItem}
              testID={`home-offer-card-${item.id}`}
              onPress={() => onPressFavoriteItem(item.id)}
              isFavorite={item.isLiked}
              onPressFavorite={() => onToggleLike(item.id)}
            />
          );
        }}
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
      style={listBackgroundStyle}
      extraData={i18n.locale}
      data={vm.savedSearchItems}
      keyExtractor={(x) => x.id}
      contentContainerStyle={styles.savedContent}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <SavedSearchCard item={item} onRemove={onRemoveSavedSearch} onPress={onPressSavedSearch} />
      )}
      ListFooterComponent={
        <View style={[styles.footer, listBackgroundStyle]}>
          <Pressable
            accessibilityRole='button'
            style={[styles.clearButton, { backgroundColor: theme.colors.backgroundSurface }]}
            onPress={onClearSavedSearches}
            testID='saved-search-clear-all'
          >
            <Typography variant='button' weight='semibold' style={{ color: theme.colors.foregroundSubdued }}>
              {vm.clearFiltersLabel}
            </Typography>
          </Pressable>
          <View style={footerSpace} />
        </View>
      }
    />
  );
};
