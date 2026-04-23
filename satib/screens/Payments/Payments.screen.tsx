import React, { memo, useCallback, useMemo } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { SortingModal, PaymentsSearchModal } from '@/components/Modal';
import { AppHeader } from '@/wrapper/AppHeader';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/metrics';
import { AppStateSurface } from '@/components/Molecules/AppStateSurface';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';
import { SvgXml } from 'react-native-svg';

import type { PaymentItemModel, PaymentsViewProps } from './Payments.types';
import { PaymentHistoryCard } from './components/PaymentHistoryCard';

const searchIcon = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.25 11.25L14.25 14.25" stroke="currentColor" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M6.75 11.25C4.23122 11.25 2.25 9.26878 2.25 6.75C2.25 4.23122 4.23122 2.25 6.75 2.25C9.26878 2.25 11.25 4.23122 11.25 6.75C11.25 9.26878 9.26878 11.25 6.75 11.25Z" stroke="currentColor" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const chevronIcon = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.6199 5.19727L7.81655 9.0006C7.36738 9.44977 6.63238 9.44977 6.18322 9.0006L2.37988 5.19727" stroke="currentColor" stroke-width="0.875" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export const PaymentsView = memo(function PaymentsView({
  headerTitle,
  filterLabel,
  filterDescription,
  sortOptions,
  sortModalVisible,
  sortModalCloseLabel,
  sortOptionTestIDPrefix,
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
  onPressOpenSortModal,
  onCloseSortModal,
  onSelectSorting,
  onPressSearch,
  onCloseSearchModal,
  onApplySearch,
  onPressItem,
  onRefresh,
  onLoadMore,
}: PaymentsViewProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();

  const iconTints = useMemo(
    () => ({
      sort: theme.colors.body,
      chevron: theme.colors.listingDetailsDecorativeIconStroke,
      search: theme.colors.modalIconSecondary,
      listFooterSpinner: theme.colors.modalIconSecondary,
    }),
    [
      theme.colors.body,
      theme.colors.listingDetailsDecorativeIconStroke,
      theme.colors.modalIconSecondary,
    ],
  );

  const triggerStyles = useMemo(
    () =>
      StyleSheet.create({
        trigger: {
          flex: 1,
          minHeight: vs(35),
          borderRadius: 10,
          paddingHorizontal: s(12),
          flexDirection: 'row',
          alignItems: 'center',
          gap: s(8),
        },
        triggerTextWrap: { flex: 1, minWidth: 0, justifyContent: 'center' },
        triggerTitle: {
          color: colorsConstants.footerLink.text,
          fontSize: s(10),
          lineHeight: s(10),
        },
        triggerValue: {
          color: colorsConstants.mainColor.text,
          fontSize: s(14),
          lineHeight: s(18),
          // marginTop: -s(2),
        },
      }),
    [theme.colors.listingDetailsTextPrimary, theme.colors.listingDetailsTextSecondary],
  );

  const sortCloseButtonTestID = useMemo(
    () => `${sortOptionTestIDPrefix.replace(/-option$/, '')}-close-button`,
    [sortOptionTestIDPrefix],
  );

  const renderItem = useCallback(
    ({ item }: { item: PaymentItemModel }) => (
      <PaymentHistoryCard item={item} onPress={() => onPressItem(item)} />
    ),
    [onPressItem],
  );

  const status: 'content' | 'loading' | 'empty' | 'error' = isInitialLoading
    ? 'loading'
    : isError
      ? 'error'
      : items.length === 0
        ? 'empty'
        : 'content';

  return (
    <View style={styles.screen}>
      <AppHeader
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
        title={headerTitle} canGoBack onPressBack={onPressBack} />

      <View style={styles.filterRow}>
        <View style={styles.filterBtn}>
          <Pressable
            onPress={onPressOpenSortModal}
            style={triggerStyles.trigger}
            testID='payments-filter'
            accessibilityRole='button'
            accessibilityLabel={`${filterLabel}, ${filterDescription}`}
          >
            <View style={triggerStyles.triggerTextWrap}>
              <Typography weight='light' style={triggerStyles.triggerTitle}>
                {filterLabel}
              </Typography>
              <Typography weight='medium' style={triggerStyles.triggerValue}>
                {filterDescription}
              </Typography>
            </View>
            <SvgXml xml={chevronIcon} color={colorsConstants.mainColor.text} />
          </Pressable>
        </View>

        <Pressable onPress={onPressSearch} style={styles.searchButton} testID='payments-search' accessibilityRole='button'>
          <SvgXml xml={searchIcon} color={colorsConstants.mainColor.text} />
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
            {isLoadingMore ? <ActivityIndicator size='small' color={iconTints.listFooterSpinner} /> : null}
            <View style={styles.footerSpacer} />
          </View>
        }
      />

      <SortingModal
        visible={sortModalVisible}
        onClose={onCloseSortModal}
        onSelect={onSelectSorting}
        title={filterLabel}
        closeLabel={sortModalCloseLabel}
        options={sortOptions}
        selectedId={selectedSortId}
        optionTestIDPrefix={sortOptionTestIDPrefix}
        closeButtonTestID={sortCloseButtonTestID}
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
    minHeight: vs(38),
    backgroundColor: colorsConstants.footerLink.background,
    borderRadius: s(12),
    position: 'relative',
  },
  screen: { flex: 1, backgroundColor: colorsConstants.mainColor.background },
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
    backgroundColor: colorsConstants.footerLink.background,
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
    color: colorsConstants.footerLink.text,
  },
});
