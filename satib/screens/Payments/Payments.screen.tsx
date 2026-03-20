import React, { memo, useCallback } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { AppHeader } from '@/components/AppHeader';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { PaymentItemModel, PaymentsViewProps } from './Payments.types';
import { PaymentHistoryCard } from './components/PaymentHistoryCard';

export const PaymentsView = memo(function PaymentsView({
  screenBg,
  headerTitle,
  filterLabel,
  items,
  onPressBack,
  onPressFilter,
  onPressSearch,
}: PaymentsViewProps) {
  const renderItem = useCallback(
    ({ item }: { item: PaymentItemModel }) => <PaymentHistoryCard item={item} />,
    []
  );

  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]} testID='payments-screen'>
      <AppHeader title={headerTitle} canGoBack onPressBack={onPressBack} />

      <View style={styles.filterRow}>
        <Pressable onPress={onPressFilter} style={styles.filterButton} testID='payments-filter' accessibilityRole='button'>
          <SymbolView name={'arrow.up.arrow.down' as any} size={16} tintColor='rgba(0,0,0,0.5)' />
          <Typography variant='body' weight='regular' style={styles.filterText}>
            {filterLabel}
          </Typography>
          <SymbolView name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }} size={16} tintColor='rgba(0,0,0,0.5)' />
        </Pressable>

        <Pressable onPress={onPressSearch} style={styles.searchButton} testID='payments-search' accessibilityRole='button'>
          <SymbolView name='magnifyingglass' size={18} tintColor='rgba(0,0,0,0.5)' />
        </Pressable>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={<View style={{ height: TAB_BAR_HEIGHT + vs(20) }} />}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  screen: { flex: 1 },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10),
    paddingHorizontal: s(16),
    marginTop: vs(8),
    marginBottom: vs(10),
  },
  filterButton: {
    flex: 1,
    minHeight: vs(42),
    borderRadius: 10,
    backgroundColor: '#F1F2F4',
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
  filterText: {
    flex: 1,
    color: '#3A3B3D',
  },
  searchButton: {
    width: s(42),
    height: s(42),
    borderRadius: 10,
    backgroundColor: '#F1F2F4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    paddingHorizontal: s(16),
    paddingBottom: vs(12),
  },
  separator: { height: vs(8) },
});

