import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { AppRestyleTheme } from '@/theme/restyleTheme';

import { AppHeader } from '@/wrapper/AppHeader';
import { ScrollPaginatedFlatList } from '@/wrapper/ScrollPaginatedFlatList';
import { Typography } from '@/components/Typography';
import { ActionModal } from '@/components/Modal/ActionModal';
import { ActivePromotionsModal } from '@/components/Modal/ActivePromotionsModal';
import { AdvertisementStatusesModal } from '@/components/Modal/AdvertisementStatusesModal';
import { ListingActionsModal } from '@/components/Modal/ListingActionsModal';
import { PaymentMethodModal } from '@/components/Modal/PaymentMethodModal';
import { StatusModal } from '@/components/Modal/StatusModal';
import { s, vs } from '@/utils/scale';

import { AdvertisementScreenFilterBar } from '@/screens/advertisement-screen/components/AdvertisementScreenFilterBar';
import { AdvertisementScreenListItem } from '@/screens/advertisement-screen/components/AdvertisementScreenListItem';
import { AdvertisementScreenListSeparator } from '@/screens/advertisement-screen/components/AdvertisementScreenListSeparator';
import { AdvertisementMyAdsListEmptyState } from '@/screens/advertisement-screen/components/AdvertisementMyAdsListEmptyState';
import { AdvertisementTitleSearchModal } from '@/screens/advertisement-screen/components/AdvertisementTitleSearchModal';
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
  titleSearchValue = '',
  onTitleSearchChange,
  titleSearchModalVisible = false,
  onOpenTitleSearchModal,
  onCloseTitleSearchModal,
  items,
  isListLoading = false,
  listErrorText = null,
  onRetryList,
  onPressBack,
  onSelectSorting,
  onPressAdvertise,
  onPressEdit,
  onPressDelete,
  onPressMore,
  onPressHeaderStatus,
  activePromotionsModalVisible = false,
  onCloseActivePromotionsModal,
  activePromotionsItems = [],
  onSelectActivePromotion,
  listingActionsModalVisible = false,
  onCloseListingActionsModal,
  onSelectListingAction,
  listingActionItems = [],
  listingActionsModalLoading = false,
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
  paymentMethodModalGuard,
  autoRenewSuccessModalVisible = false,
  onCloseAutoRenewSuccessModal,
  autoRenewSuccessTitle = 'Автопродление включено',
  autoRenewSuccessDescription = 'Объявление будет продлеваться автоматически',
  autoRenewFailModalVisible = false,
  onCloseAutoRenewFailModal,
  onRetryAutoRenew,
  inDevelopmentModalVisible = false,
  inDevelopmentTitle = '',
  inDevelopmentDescription = '',
  onCloseInDevelopmentModal,
  listRef,
  listHasMore,
  onListLoadMore,
}: AdvertisementViewProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const screenThemed = useMemo(
    () => StyleSheet.create({ root: { backgroundColor: screenBg } }),
    [screenBg]
  );
  const footerThemed = useMemo(
    () => StyleSheet.create({ text: { color: colors.advertisementSecondaryBarText } }),
    [colors.advertisementSecondaryBarText]
  );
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
    <View style={[styles.screen, screenThemed.root]}>
      <AppHeader
        variant='light'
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
        titleSearchValue={titleSearchValue}
        onPressOpenTitleSearch={onOpenTitleSearchModal ?? noop}
      />

      <AdvertisementTitleSearchModal
        visible={titleSearchModalVisible}
        value={titleSearchValue}
        onClose={onCloseTitleSearchModal ?? noop}
        onApply={(v) => onTitleSearchChange?.(v)}
      />

      <ScrollPaginatedFlatList<AdvertisementItemModel>
        ref={listRef}
        data={items}
        keyExtractor={(x) => x.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={AdvertisementScreenListSeparator}
        ListEmptyComponent={
          <AdvertisementMyAdsListEmptyState
            isLoading={isListLoading}
            errorText={listErrorText}
            onRetry={onRetryList ?? noop}
          />
        }
        onLoadMore={onListLoadMore}
        hasMore={listHasMore}
        keyboardDismissMode='on-drag'
        keyboardShouldPersistTaps='handled'
        loadMoreDistanceFromBottomPx={200}
        renderListFooter={({ itemCount }) => (
          <Typography variant='caption' weight='regular' style={[styles.footerText, footerThemed.text]}>
            Всего объявлений: {itemCount}
          </Typography>
        )}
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
        isLoading={listingActionsModalLoading}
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
        guard={paymentMethodModalGuard}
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
      <ActionModal
        visible={inDevelopmentModalVisible}
        title={inDevelopmentTitle}
        description={inDevelopmentDescription}
        primaryLabel="Понятно"
        secondaryLabel="Закрыть"
        onPrimaryPress={onCloseInDevelopmentModal ?? noop}
        onSecondaryPress={onCloseInDevelopmentModal ?? noop}
        testIDPrefix="advertisement-in-development"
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
    paddingHorizontal: s(2),
  },
});
