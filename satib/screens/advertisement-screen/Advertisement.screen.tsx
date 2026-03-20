import React, { memo, useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/AppHeader';
import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import { AdvertisementScreenFilterBar } from '@/screens/advertisement-screen/components/AdvertisementScreenFilterBar';
import { AdvertisementScreenListItem } from '@/screens/advertisement-screen/components/AdvertisementScreenListItem';
import { AdvertisementScreenListSeparator } from '@/screens/advertisement-screen/components/AdvertisementScreenListSeparator';
import type { AdvertisementItemModel, AdvertisementViewProps } from '@/types/advertisementScreen.types';

export const AdvertisementScreenView = memo(function AdvertisementScreenView({
  screenBg,
  headerTitle,
  cartCount,
  filterLabel,
  items,
  onPressBack,
  onPressFilter,
  onPressSearch,
  onPressAdvertise,
  onPressEdit,
  onPressDelete,
  onPressMore,
}: AdvertisementViewProps) {
  const cartBadge = cartCount > 0 ? 'dot' : undefined;

  const renderItem = useCallback(
    ({ item }: { item: AdvertisementItemModel }) => (
      <AdvertisementScreenListItem
        item={item}
        onPressAdvertise={onPressAdvertise}
        onPressEdit={onPressEdit}
        onPressDelete={onPressDelete}
        onPressMore={onPressMore}
      />
    ),
    [onPressAdvertise, onPressDelete, onPressEdit, onPressMore]
  );

  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <AppHeader
        title={headerTitle}
        canGoBack
        onPressBack={onPressBack}
        rightActions={[
          {
            key: 'cart',
            accessibilityLabel: 'cart',
            icon: { ios: 'cart', android: 'shopping_cart', web: 'shopping_cart' } as any,
            onPress: () => undefined,
            badge: cartBadge,
          },
        ]}
      />

      <AdvertisementScreenFilterBar
        filterLabel={filterLabel}
        onPressFilter={onPressFilter}
        onPressSearch={onPressSearch}
      />

      <FlatList
        data={items}
        keyExtractor={(x) => x.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={AdvertisementScreenListSeparator}
        ListFooterComponent={
          <Typography variant='caption' weight='regular' style={styles.footerText}>
            Всего объявлений: {items.length}
          </Typography>
        }
      />
    </View>
  );
});

const styles = StyleSheet.create({
  screen: { flex: 1 },
  listContent: {
    paddingHorizontal: s(16),
    paddingBottom: vs(24),
  },
  footerText: {
    marginTop: vs(14),
    color: 'rgba(0,0,0,0.35)',
    paddingHorizontal: s(2),
  },
});
