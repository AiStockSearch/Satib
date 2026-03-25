import React, { memo, useCallback, useMemo, useState, type ReactElement } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';
import { useTheme } from '@shopify/restyle';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import type { AppStackParamList } from '@/navigation/types';

import { AdvertisementScreenView } from '@/screens/advertisement-screen/Advertisement.screen';
import type { AdvertisementItemModel, AdvertisementSortKey, AdvertisementViewProps } from '@/types/advertisementScreen.types';
import { useAdvertisementSearchModal } from './hooks/useAdvertisementSearchModal';
import { useAdvertisementListPagination } from './hooks/useAdvertisementListPagination';
import { useAdvertisementActions } from './hooks/useAdvertisementActions';
import type { AppRestyleTheme } from '@/theme';

const TOTAL_ITEMS = 45;
const SORTING_OPTION_TO_KEY: Record<string, AdvertisementSortKey> = {
  new: 'new',
  old: 'old',
  positive: 'positive',
  negative: 'negative',
  'with-photo': 'with-photo',
};
const DEFAULT_SORT_KEY: AdvertisementSortKey = 'new';

function AdvertisementScreenInner(): ReactElement {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { visible: searchModalVisible, show: showSearchModal, hide: hideSearchModal } = useModalVisible();

  const screenBg = colors.advertisementScreenCanvas;
  const headerTitle = i18n._(t`Мои объявления`);
  const [selectedSortKey, setSelectedSortKey] = useState<AdvertisementSortKey>(DEFAULT_SORT_KEY);
  const selectedSortLabel = useMemo(() => {
    switch (selectedSortKey) {
      case 'new':
        return i18n._(t`Новые`);
      case 'old':
        return i18n._(t`Старые`);
      case 'positive':
        return i18n._(t`Положительные`);
      case 'negative':
        return i18n._(t`Отрицательные`);
      case 'with-photo':
        return i18n._(t`С фото`);
      default:
        return i18n._(t`Новые`);
    }
  }, [i18n, selectedSortKey]);
  const filterLabel = useMemo(
    () => i18n._(t`Сортировать по`),
    [i18n],
  );
  const sortOptions = useMemo<SortSelectOption[]>(
    () => [
      { id: 'new', label: i18n._(t`Новые`) },
      { id: 'old', label: i18n._(t`Старые`) },
      { id: 'positive', label: i18n._(t`Положительные`) },
      { id: 'negative', label: i18n._(t`Отрицательные`) },
      { id: 'with-photo', label: i18n._(t`С фото`) },
    ],
    [i18n]
  );

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Profile');
  }, [navigation]);

  const {
    activePromotionsModalVisible,
    hideActivePromotionsModal,
    listingActionsModalVisible,
    hideListingActionsModal,
    deactivateModalVisible,
    hideDeactivateModal,
    statusListModalVisible,
    hideStatusListModal,
    paymentMethodModalVisible,
    hidePaymentMethodModal,
    autoRenewSuccessModalVisible,
    hideAutoRenewSuccessModal,
    autoRenewSuccessTitle,
    autoRenewSuccessDescription,
    autoRenewFailModalVisible,
    hideAutoRenewFailModal,
    runAutoRenew,
    onPressDelete,
    onPressAdvertise,
    onPressMore,
    onPressHeaderStatus,
    activePromotionsItems,
    onSelectActivePromotion,
    listingActionItems,
    statusListItems,
    onSelectStatusListItem,
    onSelectListingAction,
    onConfirmDeactivate,
    advertisePayAmount,
    onPayAdvertise,
  } = useAdvertisementActions();

  const {
    searchQuery,
    searchModalItems,
    searchModalLoading,
    searchModalErrorText,
    searchModalHasMore,
    onPressSearch,
    onSearchModalQueryChange,
    onSearchModalLoadMore,
    onSearchModalRetry,
    onSearchModalSelect,
    onCloseSearchModal,
    cleanupSearchTimers,
  } = useAdvertisementSearchModal({ showSearchModal, hideSearchModal });

  const onPressEdit = useCallback((_id: string) => undefined, []);

  const fullCatalog = useMemo<AdvertisementItemModel[]>(() => {
    const out: AdvertisementItemModel[] = [];
    for (let i = 0; i < TOTAL_ITEMS; i += 1) {
      const moderated = i % 4 === 1;
      out.push({
        id: `ad-${i + 1}`,
        title: `HP Pavilion 15, объявление ${i + 1}...`,
        priceText: '278 878 сум',
        locationText: 'Ташкент, Алмазарский р-н',
        createdAt: new Date(Date.UTC(2026, 2, 1, 12, 0, 0) + i * 3600_000).toISOString(),
        score: i % 2 === 0 ? i : -i,
        hasPhoto: i % 3 !== 0,
        status: moderated ? 'moderation' : 'active',
        statusText: moderated ? 'Проверяется модератором' : 'Активно еще 13 дней',
        statusHint: moderated ? 'Обычно это занимает до 24 часов' : undefined,
        counts: { views: i, likes: i, calls: i, messages: i },
      });
    }
    return out;
  }, []);

  const { items, listRef, listHasMore, onListLoadMore } = useAdvertisementListPagination({
    fullCatalog,
    selectedSortKey,
  });

  const onSelectSorting = useCallback((id: string) => {
    const next = SORTING_OPTION_TO_KEY[id];
    if (!next) return;
    setSelectedSortKey(next);
  }, []);

  React.useEffect(
    () => () => {
      cleanupSearchTimers();
    },
    [cleanupSearchTimers]
  );

  const viewProps = useMemo<AdvertisementViewProps>(() => {
    return {
      screenBg,
      headerTitle,
      cartCount: 5,
      filterLabel,
      filterDescription: selectedSortLabel,
      sortOptions,
      selectedSortId: selectedSortKey,
      items,
      listRef,
      listHasMore,
      onListLoadMore,
      onPressBack,
      onSelectSorting,
      onPressSearch,
      onPressAdvertise,
      onPressEdit,
      onPressDelete,
      onPressMore,
      onPressHeaderStatus,
      searchModalVisible,
      onCloseSearchModal,
      searchModalItems,
      searchModalLoading,
      searchModalErrorText,
      searchModalHasMore,
      searchModalQuery: searchQuery,
      onSearchModalQueryChange,
      onSearchModalLoadMore,
      onSearchModalRetry,
      onSearchModalSelect,
      activePromotionsModalVisible,
      onCloseActivePromotionsModal: hideActivePromotionsModal,
      activePromotionsItems,
      onSelectActivePromotion,
      listingActionsModalVisible,
      onCloseListingActionsModal: hideListingActionsModal,
      onSelectListingAction,
      listingActionItems,
      deactivateModalVisible,
      onConfirmDeactivate,
      onCloseDeactivateModal: hideDeactivateModal,
      statusListModalVisible,
      onCloseStatusListModal: hideStatusListModal,
      onSelectStatusListItem,
      statusListItems,
      paymentMethodModalVisible,
      onClosePaymentMethodModal: hidePaymentMethodModal,
      advertisePayAmount,
      onPayAdvertise,
      autoRenewSuccessModalVisible,
      onCloseAutoRenewSuccessModal: hideAutoRenewSuccessModal,
      autoRenewSuccessTitle,
      autoRenewSuccessDescription,
      autoRenewFailModalVisible,
      onCloseAutoRenewFailModal: hideAutoRenewFailModal,
      onRetryAutoRenew: runAutoRenew,
    };
  }, [
    filterLabel,
    headerTitle,
    items,
    listHasMore,
    onListLoadMore,
    onPressAdvertise,
    onPressBack,
    onPressDelete,
    onPressEdit,
    onPressHeaderStatus,
    onPressMore,
    onPressSearch,
    onSearchModalLoadMore,
    onSearchModalQueryChange,
    onSearchModalRetry,
    onSearchModalSelect,
    onSelectSorting,
    selectedSortKey,
    selectedSortLabel,
    sortOptions,
    activePromotionsItems,
    activePromotionsModalVisible,
    onSelectActivePromotion,
    deactivateModalVisible,
    hideActivePromotionsModal,
    hideDeactivateModal,
    hideListingActionsModal,
    hideStatusListModal,
    listingActionItems,
    listingActionsModalVisible,
    onConfirmDeactivate,
    onCloseSearchModal,
    onSelectListingAction,
    onSelectStatusListItem,
    searchModalErrorText,
    searchModalHasMore,
    searchModalItems,
    searchModalLoading,
    searchModalVisible,
    searchQuery,
    statusListItems,
    statusListModalVisible,
    paymentMethodModalVisible,
    hidePaymentMethodModal,
    advertisePayAmount,
    onPayAdvertise,
    autoRenewSuccessModalVisible,
    hideAutoRenewSuccessModal,
    autoRenewSuccessTitle,
    autoRenewSuccessDescription,
    autoRenewFailModalVisible,
    hideAutoRenewFailModal,
    runAutoRenew,
    screenBg,
  ]);

  return (
    <AdvertisementScreenView {...viewProps} />
  );
}

export default memo(AdvertisementScreenInner);
