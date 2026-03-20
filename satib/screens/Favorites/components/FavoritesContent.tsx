import React, { memo } from 'react';
import { StyleSheet } from 'react-native';

import { View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { s, vs } from '@/utils/scale';

import type { FavoritesViewProps } from '../Favorites.screen';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FavoritesHeader } from './FavoritesHeader';
import { FavoritesTabs } from './FavoritesTabs';
import { WrapperFlatList } from './WrapperFlatList';


export const FavoritesContent = memo(function FavoritesContent({
  vm,
  onSelectTab,
  onToggleLike,
  onRemoveSavedSearch,
  onClearSavedSearches,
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
        onRemoveSavedSearch={onRemoveSavedSearch}
        onClearSavedSearches={onClearSavedSearches}
        footerSpace={footerSpace}
      />
    </View>
  );
});

export const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    paddingHorizontal: s(12),
    paddingTop: vs(10),
    paddingBottom: vs(24),
  },
  column: {
    gap: s(12),
    marginBottom: vs(14),
  },
  savedContent: {
    paddingHorizontal: s(12),
    paddingTop: vs(6),
    paddingBottom: vs(24),
  },
  clearButton: {
    marginTop: vs(16),
    minHeight: vs(42),
    borderRadius: s(8),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F2F4',
  },
  clearButtonText: {
    color: '#4A4E57',
  },
  footer: {
    paddingHorizontal: s(12),
    paddingBottom: vs(24),
  },
});

