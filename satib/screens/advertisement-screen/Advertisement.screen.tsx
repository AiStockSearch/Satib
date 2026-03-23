import React, { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppHeader } from '@/wrapper/AppHeader';
import { ScrollPaginatedFlatList } from '@/wrapper/ScrollPaginatedFlatList';
import { Typography } from '@/components/Typography';
import { ActionModal } from '@/components/Modal/ActionModal';
import { ActivePromotionsModal } from '@/components/Modal/ActivePromotionsModal';
import { AdvertisementStatusesModal } from '@/components/Modal/AdvertisementStatusesModal';
import { ListingActionsModal } from '@/components/Modal/ListingActionsModal';
import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import { SortingModal } from '@/components/Modal/SortingModal';
import { s, vs } from '@/utils/scale';

import { AdvertisementScreenFilterBar } from '@/screens/advertisement-screen/components/AdvertisementScreenFilterBar';
import { AdvertisementScreenListItem } from '@/screens/advertisement-screen/components/AdvertisementScreenListItem';
import { AdvertisementScreenListSeparator } from '@/screens/advertisement-screen/components/AdvertisementScreenListSeparator';
import type { AdvertisementItemModel, AdvertisementViewProps } from '@/types/advertisementScreen.types';

const noop = () => undefined;
const noopWithId = (_id: string) => undefined;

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
  onPressHeaderStatus,
  sortingModalVisible = false,
  onCloseSortingModal,
  onSelectSorting,
  searchModalVisible = false,
  onCloseSearchModal,
  searchModalItems = [],
  searchModalLoading = false,
  searchModalErrorText,
  searchModalHasMore = false,
  searchModalQuery = '',
  onSearchModalQueryChange,
  onSearchModalLoadMore,
  onSearchModalRetry,
  onSearchModalSelect,
  activePromotionsModalVisible = false,
  onCloseActivePromotionsModal,
  activePromotionsItems = [],
  listingActionsModalVisible = false,
  onCloseListingActionsModal,
  onSelectListingAction,
  listingActionItems = [],
  deactivateModalVisible = false,
  onConfirmDeactivate,
  onCloseDeactivateModal,
  statusListModalVisible = false,
  onCloseStatusListModal,
  onSelectStatusListItem,
  statusListItems = [],
  listRef,
  listHasMore,
  onListLoadMore,
}: AdvertisementViewProps) {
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
        variant='listing'
        title={headerTitle}
        canGoBack
        onPressBack={onPressBack}
        rightActions={[
          {
            key: 'filter',
            accessibilityLabel: filterLabel,
            icon: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' } as const,
            onPress: onPressHeaderStatus,
            ...(cartCount > 0 ? { badge: cartCount } : {}),
          },
        ]}
      />

      <AdvertisementScreenFilterBar
        filterLabel={filterLabel}
        onPressFilter={onPressFilter}
        onPressSearch={onPressSearch}
      />

      <ScrollPaginatedFlatList<AdvertisementItemModel>
        ref={listRef}
        data={items}
        keyExtractor={(x) => x.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={AdvertisementScreenListSeparator}
        onLoadMore={onListLoadMore}
        hasMore={listHasMore}
        loadMoreDistanceFromBottomPx={200}
        renderListFooter={({ itemCount }) => (
          <Typography variant='caption' weight='regular' style={styles.footerText}>
            Всего объявлений: {itemCount}
          </Typography>
        )}
      />

      <SortingModal
        visible={sortingModalVisible}
        onClose={onCloseSortingModal ?? noop}
        onSelect={onSelectSorting ?? noopWithId}
      />

      <SearchableListModal
        visible={searchModalVisible}
        onClose={onCloseSearchModal ?? noop}
        title="Поиск по брендам"
        mode="single"
        items={searchModalItems}
        loading={searchModalLoading}
        errorText={searchModalErrorText}
        hasMore={searchModalHasMore}
        searchValue={searchModalQuery}
        onSearchChange={onSearchModalQueryChange}
        onLoadMore={onSearchModalLoadMore}
        onRetry={onSearchModalRetry}
        onChangeSelection={onSearchModalSelect}
        optionTestIDPrefix="advertisement-search-option"
      />
      <ActivePromotionsModal
        visible={activePromotionsModalVisible}
        title="Активные продвижения"
        closeLabel="Закрыть"
        onClose={onCloseActivePromotionsModal ?? noop}
        items={activePromotionsItems}
      />
      <ListingActionsModal
        visible={listingActionsModalVisible}
        onClose={onCloseListingActionsModal ?? noop}
        items={listingActionItems}
        onSelect={onSelectListingAction ?? noopWithId}
      />
      <AdvertisementStatusesModal
        visible={statusListModalVisible}
        onClose={onCloseStatusListModal ?? noop}
        items={statusListItems}
        onSelect={onSelectStatusListItem ?? noopWithId}
      />
      <ActionModal
        visible={deactivateModalVisible}
        title="Деактивировать объявление?"
        description="Оно перестанет отображаться в поиске и ленте"
        primaryLabel="Деактивировать"
        secondaryLabel="Отмена"
        onPrimaryPress={onConfirmDeactivate ?? noop}
        onSecondaryPress={onCloseDeactivateModal ?? noop}
        testIDPrefix="advertisement-deactivate"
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
