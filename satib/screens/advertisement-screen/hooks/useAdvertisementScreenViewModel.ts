import { useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';

import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { APP_ROUTER } from '@/constants/ROUTER';
import { buildDetailsParamsFromCard } from '@/navigation/addons/buildDetailsParams';
import type { AppStackParamList } from '@/navigation/types';
import type {
  AdvertisementItemModel,
  AdvertisementSortKey,
  UseAdvertisementScreenViewModelResult,
} from '@/types/advertisementScreen.types';
import type { AppRestyleTheme } from '@/theme';
import { adsApi } from '@/api/ads';

import { MY_ADS_STATUS_MODAL_RESET_FILTERS_ID, type MyAdsStatusFilterId } from './myAds/advertisementMyAdsMapping';
import { useAdvertisementActions } from './useAdvertisementActions';
import { useAdvertisementFallbackCatalog } from './useAdvertisementFallbackCatalog';
import { useAdvertisementMyAdsPagination } from './useAdvertisementMyAdsPagination';
import { useAdvertisementSortLabels } from './useAdvertisementSortLabels';
import { useAdvertisementSortingAndResetHandler } from './useAdvertisementSortingAndResetHandler';
import { useAdvertisementStatusListItems } from './useAdvertisementStatusListItems';
import { useMyAdsRemoteInvalidateSubscription } from './useMyAdsRemoteInvalidateSubscription';
import { useAdvertisementScreenCopy } from './useAdvertisementScreenCopy';

const DEFAULT_SORT_KEY: AdvertisementSortKey = 'new';

export function useAdvertisementScreenViewModel(): UseAdvertisementScreenViewModelResult {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { visible: inDevelopmentModalVisible, show: showInDevelopmentModal, hide: hideInDevelopmentModal, context: inDevelopmentContext } =
    useModalVisible();
  const inDevelopmentTitle = typeof inDevelopmentContext?.title === 'string' ? inDevelopmentContext?.title : '';
  const inDevelopmentDescription =
    typeof inDevelopmentContext?.description === 'string' ? inDevelopmentContext?.description : '';

  const screenCopy = useAdvertisementScreenCopy();
  const screenBg = colors.advertisementScreenCanvas;
  const { headerTitle, listFooterTotalPrefix, adListSearchPlaceholder, listItemActionsCopy, myAdsEmptyStateCopy, modalsChromeCopy } =
    screenCopy;

  const [selectedSortKey, setSelectedSortKey] = useState<AdvertisementSortKey>(DEFAULT_SORT_KEY);
  const [selectedStatusId, setSelectedStatusId] = useState<MyAdsStatusFilterId>('active');
  const [titleSearchValue, setTitleSearchValue] = useState('');
  const [titleSearchModalVisible, setTitleSearchModalVisible] = useState(false);
  const [sortModalVisible, setSortModalVisible] = useState(false);

  const { filterLabel, selectedSortLabel, sortOptions } = useAdvertisementSortLabels(i18n, selectedSortKey);

  const fullCatalog = useAdvertisementFallbackCatalog();

  const {
    items,
    loadedItems,
    loadedDtoById,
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

  useMyAdsRemoteInvalidateSubscription({ reload });

  const statusListItems = useAdvertisementStatusListItems(i18n, loadedItems);

  /**
   * Бейдж у иконки фильтра в хедере — не «сколько объявлений», а **сколько активных фильтров по статусу**:
   * `0` при «Все объявления» (фильтр не выбран), `1` при любом из конкретных статусов.
   * Счётчики в строках модалки «Статусы объявлений» остаются в `statusListItems[].count`.
   */
  const headerStatusFilterBadgeCount = selectedStatusId === 'active' ? 0 : 1;

  const onSelectSorting = useAdvertisementSortingAndResetHandler({
    setSelectedSortKey,
    setTitleSearchValue,
    setSelectedStatusId,
    setTitleSearchModalVisible,
    setSortModalVisible,
    reload,
  });

  const openCreateListingForEdit = useCallback(
    (id: string) => {
      const cached = loadedDtoById[id];
      if (!cached) {
        showBriefHintToast(i18n._(t`Не удалось загрузить данные объявления`));
        return;
      }

      void (async () => {
        try {
          const fresh = await adsApi.getMyAdById(id);
          const dto = fresh ?? cached;
          navigation.navigate(APP_ROUTER.CreateListing, {
            flowMode: 'edit',
            sourceAdId: id,
            initialStep: 0,
            republishListItem: dto,
          });
        } catch {
          // fallback to cached list dto (может содержать только родителя categoryId)
          navigation.navigate(APP_ROUTER.CreateListing, {
            flowMode: 'edit',
            sourceAdId: id,
            initialStep: 0,
            republishListItem: cached,
          });
        }
      })();
    },
    [loadedDtoById, i18n, navigation],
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
    paymentMethodModalMethods,
    onPayAdvertise,
    isCommandInProgress,
    paymentGuard,
    paymentRedirectModalVisible,
    paymentRedirectUrl,
    onClosePaymentRedirectModal,
  } = useAdvertisementActions({
    onPressEditListing: openCreateListingForEdit,
    onSelectStatusListItem: (id) => {
      if (id === MY_ADS_STATUS_MODAL_RESET_FILTERS_ID) {
        setSelectedStatusId('active');
        setTitleSearchValue('');
        reload();
        return;
      }
      setSelectedStatusId(id as MyAdsStatusFilterId);
    },
    onOpenInDevelopment: ({ title, description }) => {
      showInDevelopmentModal({ title, description });
    },
    onDidMutateList: () => reload(),
    resolvePaidStatusCodesByAdId: (adId: string) => loadedItems.find((x) => x.id === adId)?.paidStatusCodes ?? null,
    statusListItems,
  });

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate(APP_ROUTER.Profile);
  }, [navigation]);

  const onPressEdit = openCreateListingForEdit;

  const onPressListingProduct = useCallback(
    (item: AdvertisementItemModel) => {
      navigation.navigate(
        APP_ROUTER.Details,
        buildDetailsParamsFromCard({
          itemId: item.id,
          title: item.title,
          price: { priceText: item.priceText },
          locationSnapshot: item.locationSnapshot,
        }),
      );
    },
    [navigation],
  );

  const onPressRepublish = useCallback(
    (id: string) => {
      const cached = loadedDtoById[id];
      if (!cached) {
        showBriefHintToast(i18n._(t`Не удалось загрузить данные объявления`));
        return;
      }

      void (async () => {
        try {
          const fresh = await adsApi.getMyAdById(id);
          const dto = fresh ?? cached;
          navigation.navigate(APP_ROUTER.CreateListing, {
            flowMode: 'republish',
            sourceAdId: id,
            initialStep: 7,
            republishListItem: dto,
          });
        } catch {
          navigation.navigate(APP_ROUTER.CreateListing, {
            flowMode: 'republish',
            sourceAdId: id,
            initialStep: 7,
            republishListItem: cached,
          });
        }
      })();
    },
    [loadedDtoById, i18n, navigation],
  );

  const onOpenTitleSearchModal = useCallback(() => {
    setTitleSearchModalVisible(true);
  }, []);

  const onCloseTitleSearchModal = useCallback(() => {
    setTitleSearchModalVisible(false);
  }, []);

  const onOpenSortModal = useCallback(() => {
    setSortModalVisible(true);
  }, []);

  const onCloseSortModal = useCallback(() => {
    setSortModalVisible(false);
  }, []);

  return useMemo<UseAdvertisementScreenViewModelResult>(
    () => ({
      screenBg,
      headerTitle,
      statusFilterBadgeCount: headerStatusFilterBadgeCount,
      listFooterTotalPrefix,
      filterLabel,
      filterDescription: selectedSortLabel,
      sortOptions,
      selectedSortId: selectedSortKey,
      titleSearchValue,
      onTitleSearchChange: setTitleSearchValue,
      titleSearchModalVisible,
      onOpenTitleSearchModal,
      onCloseTitleSearchModal,
      sortModalVisible,
      onOpenSortModal,
      onCloseSortModal,
      adListSearchPlaceholder,
      listItemActionsCopy,
      myAdsEmptyStateCopy,
      modalsChromeCopy,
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
      onPressRepublish,
      onPressEdit,
      onPressDelete,
      onPressMore,
      onPressListingProduct,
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
      selectedStatusListItemId: selectedStatusId,
      onCloseStatusListModal: hideStatusListModal,
      onSelectStatusListItem,
      statusListItems,
      paymentMethodModalVisible,
      onClosePaymentMethodModal: hidePaymentMethodModal,
      advertisePayAmount,
      paymentMethodModalMethods,
      onPayAdvertise,
      paymentMethodModalGuard: paymentGuard,
      paymentRedirectModalVisible,
      paymentRedirectUrl,
      onClosePaymentRedirectModal,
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
    }),
    [
      screenBg,
      headerTitle,
      listFooterTotalPrefix,
      listItemActionsCopy,
      myAdsEmptyStateCopy,
      modalsChromeCopy,
      selectedStatusId,
      filterLabel,
      selectedSortLabel,
      sortOptions,
      selectedSortKey,
      titleSearchValue,
      titleSearchModalVisible,
      onOpenTitleSearchModal,
      onCloseTitleSearchModal,
      sortModalVisible,
      onOpenSortModal,
      onCloseSortModal,
      adListSearchPlaceholder,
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
      onPressRepublish,
      onPressEdit,
      onPressDelete,
      onPressMore,
      onPressListingProduct,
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
      selectedStatusId,
      hideStatusListModal,
      onSelectStatusListItem,
      statusListItems,
      paymentMethodModalVisible,
      hidePaymentMethodModal,
      advertisePayAmount,
      paymentMethodModalMethods,
      onPayAdvertise,
      paymentGuard,
      paymentRedirectModalVisible,
      paymentRedirectUrl,
      onClosePaymentRedirectModal,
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
    ],
  );
}

export type { UseAdvertisementScreenViewModelResult } from '@/types/advertisementScreen.types';
