import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { memo, useCallback, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { useLingui } from '@lingui/react';

import { APP_ROUTER } from '@/constants/ROUTER';
import { useListingShare } from '@/hooks/useListingShare';
import { StatusModal } from '@/components/Modal/StatusModal';
import type { AppStackParamList } from '@/navigation/types';
import { navigateToCategoryFiltersMapPickerBrowse } from '@/navigation/navigateToCategoryFiltersMapPickerBrowse';
import { navigateToNestedChatDialog } from '@/navigation/navigateToNestedChatDialog';
import { navigateToNestedReviews } from '@/navigation/navigateToNestedReviews';

import { DetailsView } from './Details.screen';
import { buildDetailsOverlayMode } from './hooks/buildDetailsOverlayMode';
import { formatListingMetaLine } from './utils/formatListingMetaLine';
import {
  useDetailsAskSellerFlow,
  useDetailsCustomText,
  useDetailsExistingChatForAd,
  useDetailsListingHandlers,
  useDetailsListingUiState,
  useDetailsMapBrowseRouteParams,
  useDetailsScreenData,
} from './hooks';

type Props = NativeStackScreenProps<AppStackParamList, 'Details'>;

export const DetailsScreen = memo(function DetailsScreen({ route, navigation }: Props) {
  const { i18n } = useLingui();
  const { itemId, title, priceHint } = route.params;
  const safeItemId = itemId.trim();
  const { shareListing } = useListingShare();

  const mapBrowseResult = useDetailsMapBrowseRouteParams({
    navigation,
    routeMapPickerBrowseResult: route.params.mapPickerBrowseResult,
  });

  React.useEffect(() => {
    if (safeItemId.length > 0) return;
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
  }, [navigation, safeItemId]);

  const { detailsOverlayCopy, listingChrome, listingDetailsUiCopy, hooksCopy } = useDetailsCustomText();

  const onFavoriteToggleError = useCallback(() => {
    Alert.alert(hooksCopy.errorTitle, hooksCopy.favoriteToggleError);
  }, [hooksCopy.errorTitle, hooksCopy.favoriteToggleError]);

  const screenData = useDetailsScreenData({
    itemId: safeItemId,
    title,
    mapBrowseResult,
    priceHint,
    sellerReviewsForms: hooksCopy.sellerReviewsForms,
    onFavoriteToggleError,
  });
  const { vm, vmForView, isFavorite, onPressFavorite, detailsQuery } = screenData;

  const ui = useDetailsListingUiState();

  const existingChat = useDetailsExistingChatForAd(safeItemId);
  const [blockedSendModalVisible, setBlockedSendModalVisible] = useState(false);
  const [blockedSendPayload, setBlockedSendPayload] = useState<{
    chatId: string | null;
    message: string;
  } | null>(null);
  const [blockedSendActionPending, setBlockedSendActionPending] = useState(false);

  const askSeller = useDetailsAskSellerFlow({
    itemId: safeItemId,
    existingChatId: existingChat.existingChatId,
    sellerName: vm.seller.name,
    listingTitle: vm.title,
    copy: {
      errorTitle: hooksCopy.errorTitle,
      fallbackSendError: hooksCopy.askSeller.fallbackSendError,
      missingChatId: hooksCopy.askSeller.missingChatId,
      badRequest400: hooksCopy.askSeller.badRequest400,
      forbidden403: hooksCopy.askSeller.forbidden403,
    },
    onOpenChat: (chatId, title) => {
      navigateToNestedChatDialog(navigation, { chatId, title, listingId: safeItemId });
    },
    onShowError: (title, message) => {
      Alert.alert(title, message);
    },
    onShowBlockedSendModal: ({ chatId, message }) => {
      setBlockedSendPayload({ chatId, message });
      setBlockedSendModalVisible(true);
    },
  });

  const closeBlockedSendModal = useCallback(() => {
    if (blockedSendActionPending) return;
    setBlockedSendModalVisible(false);
    setBlockedSendPayload(null);
  }, [blockedSendActionPending]);

  const onBlockedSendSecondaryPress = useCallback(async () => {
    if (!blockedSendPayload || blockedSendActionPending) return;
    if (!blockedSendPayload.chatId) {
      closeBlockedSendModal();
      navigation.navigate(APP_ROUTER.Chats, {
        screen: APP_ROUTER.Chats,
      });
      return;
    }
    setBlockedSendActionPending(true);
    const ok = await askSeller.onRetryAfterUnblock({
      chatId: blockedSendPayload.chatId,
      message: blockedSendPayload.message,
    });
    setBlockedSendActionPending(false);
    if (ok) {
      setBlockedSendModalVisible(false);
      setBlockedSendPayload(null);
    }
  }, [askSeller, blockedSendActionPending, blockedSendPayload, closeBlockedSendModal, navigation]);

  const handlers = useDetailsListingHandlers({
    itemId: safeItemId,
    vm,
    sellerPhone: detailsQuery.data?.seller.phone ?? undefined,
    shareListing,
    toggleAllCharacteristics: ui.toggleAllCharacteristics,
    existingChatId: existingChat.existingChatId,
    copy: {
      phoneUnavailableTitle: hooksCopy.listingHandlers.phoneUnavailableTitle,
      phoneUnavailableMessage: hooksCopy.listingHandlers.phoneUnavailableMessage,
      chatOpenErrorTitle: hooksCopy.errorTitle,
      chatOpenErrorMessage: hooksCopy.listingHandlers.chatOpenErrorMessage,
      chatMissingIdMessage: hooksCopy.listingHandlers.chatMissingIdMessage,
      mapUnavailableTitle: hooksCopy.listingHandlers.mapUnavailableTitle,
      mapUnavailableMessage: hooksCopy.listingHandlers.mapUnavailableMessage,
    },
    onGoBack: () => {
      if (navigation.canGoBack()) {
        navigation.goBack();
        return;
      }
      navigation.navigate(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
    },
    onOpenSimilarItem: (id) => {
      navigation.push(APP_ROUTER.Details, { itemId: id, priceHint: undefined });
    },
    onOpenChatDialog: ({ chatId, title, listingId }) => {
      navigateToNestedChatDialog(navigation, { chatId, title, listingId });
    },
    onOpenMapPickerBrowse: ({ lat, lng, initialAddress, browseReturnItemId, browseReturnTitle }) => {
      navigateToCategoryFiltersMapPickerBrowse(navigation, {
        source: 'yandex',
        initialLat: lat,
        initialLng: lng,
        initialAddress,
        browseReturnItemId,
        browseReturnTitle,
      });
    },
    onOpenSellerReviews: ({ sellerId, sellerName, adId, adTitle }) => {
      navigateToNestedReviews(navigation, {
        mode: 'seller',
        sellerId,
        sellerName,
        adId,
        adTitle,
      });
    },
    onOpenLeaveReview: ({ sellerId, sellerName, adId, adTitle }) => {
      navigateToNestedReviews(navigation, {
        mode: 'seller',
        sellerId,
        sellerName,
        adId,
        adTitle,
        openCreateReview: true,
      });
    },
    onPressSeller: () => {
      Alert.alert(hooksCopy.sellerProfileStubTitle, hooksCopy.sellerProfileStubMessage);
    },
    onShowAlert: (title, message) => {
      Alert.alert(title, message);
    },
  });

  const detailsOverlayMode = useMemo(() => buildDetailsOverlayMode(detailsQuery), [detailsQuery]);

  const listingMetaLine = useMemo(
    () => formatListingMetaLine(vmForView.listingMeta, i18n),
    [vmForView.listingMeta, i18n]
  );

  const onDetailsOverlayRetry = useCallback(() => {
    void detailsQuery.refetch();
  }, [detailsQuery]);

  const hasListingCoordinates = useMemo(() => {
    const lat = vm.latitude;
    const lng = vm.longitude;
    return Number.isFinite(lat) && Number.isFinite(lng) && !(lat === 0 && lng === 0);
  }, [vm.latitude, vm.longitude]);

  const locationAddressLine = vmForView.locationTitle.trim();

  const existingChatPreview = useMemo(() => {
    if (!existingChat.existingChatId) return null;
    return {
      chatId: existingChat.existingChatId,
      viewerIsSeller: existingChat.viewerIsSeller,
      lines: existingChat.previewLines,
      isLoading: existingChat.isPreviewBodyLoading,
    };
  }, [
    existingChat.existingChatId,
    existingChat.isPreviewBodyLoading,
    existingChat.previewLines,
    existingChat.viewerIsSeller,
  ]);

  const onPressOpenExistingChat = useCallback(() => {
    const id = existingChat.existingChatId;
    if (!id) return;
    const title = (vm.title ?? '').trim() || vm.seller.name;
    navigateToNestedChatDialog(navigation, { chatId: id, title, listingId: safeItemId });
  }, [existingChat.existingChatId, navigation, safeItemId, vm.seller.name, vm.title]);

  if (safeItemId.length === 0) return null;

  return (
    <>
      <DetailsView
        isFavorite={isFavorite}
        vm={vmForView}
        listingChrome={listingChrome}
        listingDetailsUiCopy={listingDetailsUiCopy}
        listingMetaLine={listingMetaLine}
        detailsOverlayMode={detailsOverlayMode}
        detailsOverlayCopy={detailsOverlayCopy}
        onDetailsOverlayRetry={onDetailsOverlayRetry}
        locationAddressLine={locationAddressLine}
        hasListingCoordinates={hasListingCoordinates}
        activeImageIndex={ui.activeImageIndex}
        isDescriptionExpanded={ui.isDescriptionExpanded}
        isAllCharacteristicsExpanded={ui.isAllCharacteristicsExpanded}
        onPressBack={handlers.onPressBack}
        onPressShare={handlers.onPressShare}
        onPressFavorite={onPressFavorite}
        onPressCall={handlers.onPressCall}
        onPressChat={handlers.onPressChat}
        onPressOpenMap={handlers.onPressOpenMap}
        onPressSeller={handlers.onPressSeller}
        onPressSellerReviews={handlers.onPressSellerReviews}
        onToggleDescription={ui.toggleDescription}
        descriptionImagePreviewUri={ui.descriptionImagePreviewUri}
        onCloseDescriptionImagePreview={ui.onCloseDescriptionImagePreview}
        onPressDescriptionImage={ui.onPressDescriptionImage}
        onPressAllCharacteristics={handlers.onPressAllCharacteristics}
        onPressLeaveReview={handlers.onPressLeaveReview}
        onPressSimilarItem={handlers.onPressSimilarItem}
        onSubmitQuestion={askSeller.onSubmitQuestion}
        onActiveImageChange={ui.setActiveImageIndex}
        existingChatPreview={existingChatPreview}
        onPressOpenExistingChat={onPressOpenExistingChat}
      />
      <StatusModal
        visible={blockedSendModalVisible}
        title={hooksCopy.askSeller.blockedSendTitle}
        description={hooksCopy.askSeller.blockedSendDescription}
        buttonLabel={hooksCopy.askSeller.blockedSendPrimaryLabel}
        secondaryButtonLabel={blockedSendPayload?.chatId
          ? hooksCopy.askSeller.blockedSendSecondaryLabel
          : hooksCopy.askSeller.blockedSendNoChatSecondaryLabel}
        onSecondaryPress={onBlockedSendSecondaryPress}
        onClose={closeBlockedSendModal}
        iconType='error'
        testIDPrefix='details-ask-seller-blocked-modal'
      />
    </>
  );
});
