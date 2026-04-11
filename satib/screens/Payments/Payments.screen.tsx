import React, { memo, useCallback } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLingui } from '@lingui/react';

import { SymbolView } from 'expo-symbols';

import { AppHeader } from '@/wrapper/AppHeader';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { AppStateSurface } from '@/components/Molecules/AppStateSurface';
import { SortSelectWithSearch } from '@/components/Molecules/SortSelectWithSearch';
import { s, vs } from '@/utils/scale';

import type { PaymentItemModel, PaymentsViewProps } from './Payments.types';
import { PaymentHistoryCard } from './components/PaymentHistoryCard';
import { PaymentsSearchModal } from '@/components/Modal';

export const PaymentsView = memo(function PaymentsView({
  screenBg,
  headerTitle,
  filterLabel,
  filterDescription,
  sortOptions,
  selectedSortId,
  items,
  searchCriteria,
  searchModalVisible,
  hasActiveSearch,
  searchSummaryText,
  isInitialLoading,
  isError,
  isRefreshing,
  isLoadingMore,
  emptyTitle,
  emptySubtitle,
  errorTitle,
  errorSubtitle,
  retryLabel,
  onPressBack,
  onSelectSorting,
  onPressSearch,
  onCloseSearchModal,
  onApplySearch,
  onPressItem,
  onRefresh,
  onLoadMore,
}: PaymentsViewProps) {
  const { i18n } = useLingui();

  const renderItem = useCallback(
    ({ item }: { item: PaymentItemModel }) => (
      <PaymentHistoryCard item={item} onPress={() => onPressItem(item)} />
    ),
    [onPressItem]
  );

  const status: 'content' | 'loading' | 'empty' | 'error' = isInitialLoading
    ? 'loading'
    : isError
      ? 'error'
      : items.length === 0
        ? 'empty'
        : 'content';

  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]} testID='payments-screen'>
      <AppHeader 
      variant='light'
      title={headerTitle} canGoBack onPressBack={onPressBack} />

      <View style={styles.filterRow}>
        <View style={styles.filterBtn}>

          <SortSelectWithSearch
            title={filterLabel}
            value={filterDescription}
            options={sortOptions}
            selectedId={selectedSortId}
            onSelect={onSelectSorting}
            testIDPrefix='payments-filter'
          />
        </View>

        <Pressable onPress={onPressSearch} style={styles.searchButton} testID='payments-search' accessibilityRole='button'>
          <SymbolView name='magnifyingglass' size={18} tintColor='hsla(0, 0%, 0%, 0.5)' />
        </Pressable>
      </View>
      {hasActiveSearch ? (
        <View style={styles.searchSummaryWrap}>
          <Text style={styles.searchSummaryText} testID='payments-search-active-summary'>
            {searchSummaryText}
          </Text>
        </View>
      ) : null}

      <FlatList
        data={items}
        extraData={i18n.locale}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.6}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <AppStateSurface
            status={status === 'content' ? 'empty' : status}
            title={status === 'error' ? errorTitle : emptyTitle}
            subtitle={status === 'error' ? errorSubtitle : emptySubtitle}
            retryAction={
              status === 'error'
                ? {
                    label: retryLabel,
                    onPress: onRefresh,
                    testID: 'payments-retry',
                  }
                : undefined
            }
            testID='payments-state-surface'
          />
        }
        ListFooterComponent={
          <View style={styles.listFooter}>
            {isLoadingMore ? <ActivityIndicator size='small' color='hsla(0, 0%, 0%, 0.35)' /> : null}
            <View style={styles.footerSpacer} />
          </View>
        }
      />

      <PaymentsSearchModal
        visible={searchModalVisible}
        initialCriteria={searchCriteria}
        onClose={onCloseSearchModal}
        onApply={onApplySearch}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  filterBtn: {
    flex: 1,
    borderWidth: 1,
    minHeight: vs(38),
    backgroundColor: 'white',
    borderColor: 'hsla(0, 0%, 0%, 0.08)',
    borderRadius: s(12),
    position: 'relative',
  },
  screen: { flex: 1 },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10),
    paddingHorizontal: s(16),
    marginTop: vs(8),
    marginBottom: vs(10),
  },
  searchButton: {
    width: vs(35),
    height: vs(35),
    borderRadius: 10,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    paddingHorizontal: s(16),
    paddingBottom: vs(12),
  },
  listFooter: {
    alignItems: 'center',
  },
  footerSpacer: {
    height: TAB_BAR_HEIGHT + vs(20),
  },
  separator: { height: vs(8) },
  searchSummaryWrap: {
    paddingHorizontal: s(16),
    marginBottom: vs(8),
  },
  searchSummaryText: {
    fontSize: s(12),
    color: 'hsla(0, 0%, 0%, 0.6)',
  },
});

