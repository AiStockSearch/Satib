import React, { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppHeader } from '@/wrapper/AppHeader';
import { ScrollPaginatedFlatList } from '@/wrapper/ScrollPaginatedFlatList';
import { Typography } from '@/components/Typography';
import { ActionModal } from '@/components/Modal/ActionModal';
import { ActivePromotionsModal } from '@/components/Modal/ActivePromotionsModal';
import { AdvertisementStatusesModal } from '@/components/Modal/AdvertisementStatusesModal';
import { ListingActionsModal } from '@/components/Modal/ListingActionsModal';
import { PaymentMethodModal } from '@/components/Modal/PaymentMethodModal';
import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import { StatusModal } from '@/components/Modal/StatusModal';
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
  filterDescription,
  sortOptions,
  selectedSortId,
  items,
  onPressBack,
  onSelectSorting,
  onPressSearch,
  onPressAdvertise,
  onPressEdit,
  onPressDelete,
  onPressMore,
  onPressHeaderStatus,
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
  onSelectActivePromotion,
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
  paymentMethodModalVisible = false,
  onClosePaymentMethodModal,
  advertisePayAmount = 0,
  onPayAdvertise,
  autoRenewSuccessModalVisible = false,
  onCloseAutoRenewSuccessModal,
  autoRenewSuccessTitle = 'Автопродление включено',
  autoRenewSuccessDescription = 'Объявление будет продлеваться автоматически',
  autoRenewFailModalVisible = false,
  onCloseAutoRenewFailModal,
  onRetryAutoRenew,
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
        filterDescription={filterDescription}
        sortOptions={sortOptions}
        selectedSortId={selectedSortId}
        onSelectSorting={onSelectSorting}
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
        onSelectItem={onSelectActivePromotion}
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
      <PaymentMethodModal
        visible={paymentMethodModalVisible}
        onClose={onClosePaymentMethodModal ?? noop}
        payAmount={advertisePayAmount}
        onPay={onPayAdvertise}
      />
      <StatusModal
        visible={autoRenewSuccessModalVisible}
        title={autoRenewSuccessTitle}
        description={autoRenewSuccessDescription}
        buttonLabel="Понятно"
        onClose={onCloseAutoRenewSuccessModal ?? noop}
        testIDPrefix="advertisement-autorenew-success"
      />
      <ActionModal
        visible={autoRenewFailModalVisible}
        title="Не удалось включить автопродление"
        description="Недостаточно средств на кошельке. Пополните баланс и попробуйте снова."
        primaryLabel="Повторить"
        secondaryLabel="Отмена"
        onPrimaryPress={onRetryAutoRenew ?? noop}
        onSecondaryPress={onCloseAutoRenewFailModal ?? noop}
        testIDPrefix="advertisement-autorenew-fail"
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
