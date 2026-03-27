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
import { useAdvertisementMyAdsPagination } from './hooks/useAdvertisementMyAdsPagination';
import { useAdvertisementActions } from './hooks/useAdvertisementActions';
import type { AppRestyleTheme } from '@/theme';
import type { AdvertisementStatusStatItem } from '@/components/Modal';

const TOTAL_ITEMS = 45;
/** Фиксированный набор сортировок в UI (без «ранга»/просмотров — см. backend `RANK_*` при необходимости отдельной задачей). */
const SORTING_OPTION_TO_KEY: Record<string, AdvertisementSortKey> = {
  new: 'new',
  old: 'old',
  'with-photo': 'with-photo',
};
const DEFAULT_SORT_KEY: AdvertisementSortKey = 'new';

function AdvertisementScreenInner(): ReactElement {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { visible: inDevelopmentModalVisible, show: showInDevelopmentModal, hide: hideInDevelopmentModal, context: inDevelopmentContext } =
    useModalVisible();
  const inDevelopmentTitle = typeof inDevelopmentContext?.title === 'string' ? inDevelopmentContext?.title : '';
  const inDevelopmentDescription =
    typeof inDevelopmentContext?.description === 'string' ? inDevelopmentContext?.description : '';

  const screenBg = colors.advertisementScreenCanvas;
  const headerTitle = i18n._(t`Мои объявления`);
  const [selectedSortKey, setSelectedSortKey] = useState<AdvertisementSortKey>(DEFAULT_SORT_KEY);
  const [selectedStatusId, setSelectedStatusId] = useState<
    'all' | 'active' | 'unpublished' | 'moderation' | 'archive'
  >('all');
  const [titleSearchValue, setTitleSearchValue] = useState('');
  const [titleSearchModalVisible, setTitleSearchModalVisible] = useState(false);
  const selectedSortLabel = useMemo(() => {
    switch (selectedSortKey) {
      case 'old':
        return i18n._(t`Старые`);
      case 'with-photo':
        return i18n._(t`С фото`);
      case 'new':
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
      { id: 'with-photo', label: i18n._(t`С фото`) },
      { id: 'reset', label: i18n._(t`Сбросить всё`) },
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

  const {
    items,
    loadedItems,
    listRef,
    listHasMore,
    onListLoadMore,
    reload,
    isListLoading,
    errorText,
    retry,
  } = useAdvertisementMyAdsPagination({
    fullCatalogFallback: fullCatalog,
    selectedSortKey,
    selectedStatusId,
    searchQuery: titleSearchValue,
  });

  const statusListItems = useMemo<AdvertisementStatusStatItem[]>(
    () => {
      const byStatus = loadedItems.reduce(
        (acc, x) => {
          acc.all += 1;
          if (x.status === 'active') acc.active += 1;
          else if (x.status === 'moderation') acc.moderation += 1;
          else if (x.status === 'archive') acc.archive += 1;
          else if (x.status === 'unpublished') acc.unpublished += 1;
          return acc;
        },
        { all: 0, active: 0, unpublished: 0, moderation: 0, archive: 0 },
      );

      return [
        { id: 'all', label: i18n._(t`Все объявления`), count: byStatus.all },
        { id: 'active', label: i18n._(t`Активные`), count: byStatus.active },
        { id: 'unpublished', label: i18n._(t`Неопубликованные`), count: byStatus.unpublished },
        { id: 'moderation', label: i18n._(t`На модерации`), count: byStatus.moderation },
        { id: 'archive', label: i18n._(t`Архив`), count: byStatus.archive },
      ];
    },
    [i18n, loadedItems],
  );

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
    onSelectStatusListItem,
    onSelectListingAction,
    onConfirmDeactivate,
    advertisePayAmount,
    onPayAdvertise,
    isCommandInProgress,
    paymentGuard,
  } = useAdvertisementActions({
    onSelectStatusListItem: (id) => {
      if (id === 'unpublished') {
        showInDevelopmentModal({
          title: 'В разработке',
          description:
            'Фильтр «Неопубликованные» требует уточнения бизнес-семантики и маппинга backend-статусов.',
        });
        setSelectedStatusId('all');
        return;
      }
      setSelectedStatusId(id as any);
    },
    onOpenInDevelopment: ({ title, description }) => {
      showInDevelopmentModal({ title, description });
    },
    onDidMutateList: () => reload(),
    resolvePaidStatusCodesByAdId: (adId: string) => loadedItems.find((x) => x.id === adId)?.paidStatusCodes ?? null,
    statusListItems,
  });

  const onPressEdit = useCallback(
    (_id: string) => {
      showInDevelopmentModal({
        title: 'В разработке',
        description: 'Экран редактирования объявления будет добавлен позже.',
      });
    },
    [showInDevelopmentModal]
  );

  const onOpenTitleSearchModal = useCallback(() => {
    setTitleSearchModalVisible(true);
  }, []);

  const onCloseTitleSearchModal = useCallback(() => {
    setTitleSearchModalVisible(false);
  }, []);

  const onSelectSorting = useCallback(
    (id: string) => {
      if (id === 'reset') {
        setSelectedSortKey(DEFAULT_SORT_KEY);
        setTitleSearchValue('');
        setSelectedStatusId('all');
        setTitleSearchModalVisible(false);
        reload();
        return;
      }
      const next = SORTING_OPTION_TO_KEY[id];
      if (!next) return;
      setSelectedSortKey(next);
    },
    [reload]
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
      titleSearchValue,
      onTitleSearchChange: setTitleSearchValue,
      titleSearchModalVisible,
      onOpenTitleSearchModal,
      onCloseTitleSearchModal,
      items,
      isListLoading,
      listErrorText: errorText,
      onRetryList: retry,
      listRef,
      listHasMore,
      onListLoadMore,
      onPressBack,
      onSelectSorting,
      onPressAdvertise,
      onPressEdit,
      onPressDelete,
      onPressMore,
      onPressHeaderStatus,
      activePromotionsModalVisible,
      onCloseActivePromotionsModal: hideActivePromotionsModal,
      activePromotionsItems,
      onSelectActivePromotion,
      listingActionsModalVisible,
      onCloseListingActionsModal: hideListingActionsModal,
      onSelectListingAction,
      listingActionItems,
      listingActionsModalLoading: isCommandInProgress,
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
      paymentMethodModalGuard: paymentGuard,
      autoRenewSuccessModalVisible,
      onCloseAutoRenewSuccessModal: hideAutoRenewSuccessModal,
      autoRenewSuccessTitle,
      autoRenewSuccessDescription,
      autoRenewFailModalVisible,
      onCloseAutoRenewFailModal: hideAutoRenewFailModal,
      onRetryAutoRenew: runAutoRenew,

      inDevelopmentModalVisible,
      inDevelopmentTitle,
      inDevelopmentDescription,
      onCloseInDevelopmentModal: hideInDevelopmentModal,
    };
  }, [
    screenBg,
    headerTitle,
    filterLabel,
    selectedSortLabel,
    sortOptions,
    selectedSortKey,
    titleSearchValue,
    titleSearchModalVisible,
    onOpenTitleSearchModal,
    onCloseTitleSearchModal,
    items,
    isListLoading,
    errorText,
    retry,
    listRef,
    listHasMore,
    onListLoadMore,
    onPressBack,
    onSelectSorting,
    onPressAdvertise,
    onPressEdit,
    onPressDelete,
    onPressMore,
    onPressHeaderStatus,
    activePromotionsModalVisible,
    hideActivePromotionsModal,
    activePromotionsItems,
    onSelectActivePromotion,
    listingActionsModalVisible,
    hideListingActionsModal,
    onSelectListingAction,
    listingActionItems,
    isCommandInProgress,
    deactivateModalVisible,
    onConfirmDeactivate,
    hideDeactivateModal,
    statusListModalVisible,
    hideStatusListModal,
    onSelectStatusListItem,
    statusListItems,
    paymentMethodModalVisible,
    hidePaymentMethodModal,
    advertisePayAmount,
    onPayAdvertise,
    paymentGuard,
    autoRenewSuccessModalVisible,
    hideAutoRenewSuccessModal,
    autoRenewSuccessTitle,
    autoRenewSuccessDescription,
    autoRenewFailModalVisible,
    hideAutoRenewFailModal,
    runAutoRenew,
    inDevelopmentModalVisible,
    inDevelopmentTitle,
    inDevelopmentDescription,
    hideInDevelopmentModal,
  ]);

  return (
    <AdvertisementScreenView {...viewProps} />
  );
}

export default memo(AdvertisementScreenInner);
