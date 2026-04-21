import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { memo, useCallback, useMemo, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { useLingui } from '@lingui/react';
import { CommonActions } from '@react-navigation/native';

import { useEventBusListener } from '@/core/react/AppCoreProvider';
import { useFamous } from '@/core/react/contexts/FamousContext';
import { useFavoriteCommands } from '@/features/favorites';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useAuth } from '@/navigation/auth/AuthContext';
import { createAuthGate } from '@/navigation/auth/authGate';
import { useListingShare } from '@/hooks/useListingShare';
import { ReviewActionsModal, ReviewReportModal, StatusModal } from '@/components/Modal';
import type { AppStackParamList } from '@/navigation/types';
import { navigateToCategoryFiltersMapPickerBrowse } from '@/navigation/navigate/navigateToCategoryFiltersMapPickerBrowse';
import { navigateToNestedChatDialog } from '@/navigation/navigate/navigateToNestedChatDialog';
import { navigateToNestedReviews } from '@/navigation/navigate/navigateToNestedReviews';
import { uiLogInfo } from '@/core/logger';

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
  useDetailsReportComplaintFlow,
  useDetailsScreenData,
} from './hooks';

type Props = NativeStackScreenProps<AppStackParamList, 'Details'>;

export const DetailsScreen = memo(function DetailsScreen({ route, navigation }: Props) {
  const { i18n } = useLingui();
  const { isSignedIn } = useAuth();
  const authGate = createAuthGate({
    isSignedIn,
    navigateToAuth: () => {
      navigation.dispatch(CommonActions.navigate('Auth'));
    },
  });
  const { itemId, title, priceHint } = route.params;
  const safeItemId = itemId.trim();
  React.useEffect(() => {
    uiLogInfo('ui.action', {
      actionId: 'details.open',
      screen: 'Details',
      target: 'Screen',
      itemId: safeItemId,
    });
  }, [safeItemId]);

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

  const {
    detailsOverlayCopy,
    listingChrome,
    listingDetailsUiCopy,
    hooksCopy,
    listingReportReasons,
  } = useDetailsCustomText();
  const reportFlow = useDetailsReportComplaintFlow(safeItemId, listingReportReasons, {
    fallbackError: hooksCopy.listingHandlers.chatOpenErrorMessage,
    noReasonsError: i18n._('Выберите причину жалобы'),
    reasonsHeaderPrefix: i18n._('Причины:'),
  });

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

  const { state: famousState } = useFamous();
  const { toggleFavoriteFromSimilarRow, togglePinnedWithRemoteSync } = useFavoriteCommands();

  /** Локальный слой «сразу после тапа», по смыслу как `useHybridFavorite` для основного объявления. */
  const [similarFavoriteTap, setSimilarFavoriteTap] = useState<Record<string, boolean>>({});

  const similarItemsForView = useMemo(
    () =>
      (vmForView.similarItems ?? []).map((it) => {
        const pinned = famousState.pinnedPaymosIds.includes(it.id);
        const tap = similarFavoriteTap[it.id];
        const isFavorite = tap !== undefined ? tap : pinned;
        return { ...it, isFavorite };
      }),
    [famousState.pinnedPaymosIds, similarFavoriteTap, vmForView.similarItems]
  );

  const vmWithSimilarFavorites = useMemo(
    () => ({
      ...vmForView,
      similarItems: similarItemsForView,
    }),
    [similarItemsForView, vmForView]
  );

  const clearSimilarFavoriteTap = useCallback((adId: string) => {
    setSimilarFavoriteTap((prev) => {
      if (!(adId in prev)) return prev;
      const { [adId]: _removed, ...rest } = prev;
      return rest;
    });
  }, []);

  const onToggleSimilarFavorite = useCallback(
    (id: string) => {
      const tid = id.trim();
      if (!tid.length) return;
      const pinned = famousState.pinnedPaymosIds.includes(tid);
      const next = !pinned;
      setSimilarFavoriteTap((s) => ({ ...s, [tid]: next }));
      const sim = (vmForView.similarItems ?? []).find((x) => x.id === tid);
      if (sim) {
        toggleFavoriteFromSimilarRow(sim);
      } else {
        // Rare: id missing from current VM slice (stale list). Toggle+sync only — no paymo merge.
        togglePinnedWithRemoteSync(tid);
      }
    },
    [
      famousState.pinnedPaymosIds,
      toggleFavoriteFromSimilarRow,
      togglePinnedWithRemoteSync,
      vmForView.similarItems,
    ]
  );

  const similarIdsRef = useRef<Set<string>>(new Set());
  similarIdsRef.current = new Set((vmForView.similarItems ?? []).map((x) => x.id));

  useEventBusListener(
    'favorites:remote_sync_settled',
    useCallback(
      (payload: { adId: string }) => {
        if (!similarIdsRef.current.has(payload.adId)) return;
        clearSimilarFavoriteTap(payload.adId);
      },
      [clearSimilarFavoriteTap]
    )
  );

  useEventBusListener(
    'favorites:remote_sync_failed',
    useCallback(
      (payload: { adId: string }) => {
        if (payload.adId === safeItemId) return;
        if (similarIdsRef.current.has(payload.adId)) {
          clearSimilarFavoriteTap(payload.adId);
          onFavoriteToggleError();
        }
      },
      [clearSimilarFavoriteTap, onFavoriteToggleError, safeItemId]
    )
  );

  const ui = useDetailsListingUiState();

  const existingChat = useDetailsExistingChatForAd(safeItemId);
  const [blockedSendModalVisible, setBlockedSendModalVisible] = useState(false);
  const [blockedSendPayload, setBlockedSendPayload] = useState<{
    chatId: string | null;
    message: string;
  } | null>(null);

  const [blockedSendActionPending, setBlockedSendActionPending] = useState(false);
  const resolvedSellerPhone = useMemo(() => {
    const directSellerPhone = (detailsQuery.data?.seller?.phone ?? '').trim();
    if (directSellerPhone.length > 0) return directSellerPhone;
    const legacySellerPhone = (
      (detailsQuery.data as { user?: { user?: { phone?: string | null } } } | undefined)?.user?.user
        ?.phone ?? ''
    ).trim();
    return legacySellerPhone.length > 0 ? legacySellerPhone : undefined;
  }, [detailsQuery.data]);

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
      navigateToNestedChatDialog(
        navigation,
        { chatId, title, listingId: safeItemId },
        { isSignedIn }
      );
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

  const listingHandlersCopy = useMemo(
    () => ({
      phoneUnavailableTitle: hooksCopy.listingHandlers.phoneUnavailableTitle,
      phoneUnavailableMessage: hooksCopy.listingHandlers.phoneUnavailableMessage,
      chatOpenErrorTitle: hooksCopy.errorTitle,
      chatOpenErrorMessage: hooksCopy.listingHandlers.chatOpenErrorMessage,
      chatMissingIdMessage: hooksCopy.listingHandlers.chatMissingIdMessage,
      mapUnavailableTitle: hooksCopy.listingHandlers.mapUnavailableTitle,
      mapUnavailableMessage: hooksCopy.listingHandlers.mapUnavailableMessage,
    }),
    [
      hooksCopy.errorTitle,
      hooksCopy.listingHandlers.chatMissingIdMessage,
      hooksCopy.listingHandlers.chatOpenErrorMessage,
      hooksCopy.listingHandlers.mapUnavailableMessage,
      hooksCopy.listingHandlers.mapUnavailableTitle,
      hooksCopy.listingHandlers.phoneUnavailableMessage,
      hooksCopy.listingHandlers.phoneUnavailableTitle,
    ]
  );

  const onGoBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
  }, [navigation]);

  const onOpenSimilarItem = useCallback(
    (id: string) => {
      navigation.push(APP_ROUTER.Details, { itemId: id, priceHint: undefined });
    },
    [navigation]
  );

  const onOpenChatDialog = useCallback(
    (args: { chatId: string; title: string; listingId: string }) => {
      navigateToNestedChatDialog(navigation, args, { isSignedIn });
    },
    [isSignedIn, navigation]
  );

  const onOpenMapPickerBrowse = useCallback(
    (args: {
      lat: number;
      lng: number;
      initialAddress?: string;
      browseReturnItemId: string;
      browseReturnTitle: string;
    }) => {
      navigateToCategoryFiltersMapPickerBrowse(navigation, {
        source: 'webview',
        initialLat: args.lat,
        initialLng: args.lng,
        initialAddress: args.initialAddress,
        browseReturnItemId: args.browseReturnItemId,
        browseReturnTitle: args.browseReturnTitle,
      });
    },
    [navigation]
  );

  const onOpenSellerReviews = useCallback(
    (args: { sellerId: string; sellerName: string; adId: string; adTitle: string }) => {
      navigateToNestedReviews(
        navigation,
        {
          mode: 'seller',
          sellerId: args.sellerId,
          sellerName: args.sellerName,
          adId: args.adId,
          adTitle: args.adTitle,
        },
        { isSignedIn }
      );
    },
    [isSignedIn, navigation]
  );

  const onOpenLeaveReview = useCallback(() => {
    reportFlow.actions.onPressReport();
  }, [reportFlow.actions.onPressReport]);

  const onPressSellerStub = useCallback(() => {
    Alert.alert(hooksCopy.sellerProfileStubTitle, hooksCopy.sellerProfileStubMessage);
  }, [hooksCopy.sellerProfileStubMessage, hooksCopy.sellerProfileStubTitle]);

  const onShowAlert = useCallback((title: string, message: string) => {
    Alert.alert(title, message);
  }, []);

  const handlers = useDetailsListingHandlers({
    itemId: safeItemId,
    vm,
    sellerPhone: resolvedSellerPhone,
    shareListing,
    toggleAllCharacteristics: ui.toggleAllCharacteristics,
    existingChatId: existingChat.existingChatId,
    copy: listingHandlersCopy,
    onGoBack,
    onOpenSimilarItem,
    onOpenChatDialog,
    onOpenMapPickerBrowse,
    onOpenSellerReviews,
    onOpenLeaveReview,
    onPressSeller: onPressSellerStub,
    onShowAlert,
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
    uiLogInfo('ui.action', {
      actionId: 'details.open_existing_chat',
      screen: 'Details',
      target: 'ExistingChatButton',
      chatId: id,
      itemId: safeItemId,
    });
    const title = (vm.title ?? '').trim() || vm.seller.name;
    navigateToNestedChatDialog(
      navigation,
      { chatId: id, title, listingId: safeItemId },
      { isSignedIn }
    );
  }, [existingChat.existingChatId, isSignedIn, navigation, safeItemId, vm.seller.name, vm.title]);

  const onPressChatGuarded = useCallback(() => {
    authGate.guardRoute(APP_ROUTER.Chats, handlers.onPressChat);
  }, [authGate, handlers.onPressChat]);

  const onSubmitQuestionGuarded = useCallback(
    (message: string, options?: Parameters<typeof askSeller.onSubmitQuestion>[1]) => {
      authGate.guardRoute(APP_ROUTER.Chats, () => {
        void askSeller.onSubmitQuestion(message, options);
      });
    },
    [askSeller, authGate]
  );

  if (safeItemId.length === 0) return null;

  return (
    <>
      <DetailsView
        hideGuestRestrictedActions={!isSignedIn}
        isFavorite={isFavorite}
        vm={vmWithSimilarFavorites}
        listingChrome={listingChrome}
        sellerPhone={resolvedSellerPhone}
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
        onPressChat={onPressChatGuarded}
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
        onToggleSimilarFavorite={onToggleSimilarFavorite}
        onSubmitQuestion={onSubmitQuestionGuarded}
        onActiveImageChange={ui.setActiveImageIndex}
        existingChatPreview={existingChatPreview}
        onPressOpenExistingChat={onPressOpenExistingChat}
      />
      <StatusModal
        visible={blockedSendModalVisible}
        title={hooksCopy.askSeller.blockedSendTitle}
        description={hooksCopy.askSeller.blockedSendDescription}
        buttonLabel={hooksCopy.askSeller.blockedSendPrimaryLabel}
        secondaryButtonLabel={
          blockedSendPayload?.chatId
            ? hooksCopy.askSeller.blockedSendSecondaryLabel
            : hooksCopy.askSeller.blockedSendNoChatSecondaryLabel
        }
        onSecondaryPress={onBlockedSendSecondaryPress}
        onClose={closeBlockedSendModal}
        iconType='error'
        testIDPrefix='details-ask-seller-blocked-modal'
      />
      <ReviewActionsModal
        visible={reportFlow.state.reportModalVisible}
        actions={listingReportReasons.map((reason) => ({ id: reason.id, label: reason.label }))}
        onClose={() => reportFlow.actions.setReportModalVisible(false)}
        onSelect={(id) => {
          reportFlow.actions.setReportModalVisible(false);
          reportFlow.actions.setReportReasonIds([id]);
          reportFlow.actions.queueNextModal(() => reportFlow.actions.setReportFormVisible(true));
        }}
      />
      <ReviewReportModal
        visible={reportFlow.state.reportFormVisible}
        selectedReasonIds={reportFlow.state.reportReasonIds}
        comment={reportFlow.state.reportComment}
        reasons={listingReportReasons}
        submitLoading={reportFlow.reportComplaintMutation.isPending}
        onClose={() => reportFlow.actions.setReportFormVisible(false)}
        onCancel={() => reportFlow.actions.setReportFormVisible(false)}
        onToggleReason={(reasonId) => {
          const next = reportFlow.state.reportReasonIds.includes(reasonId)
            ? reportFlow.state.reportReasonIds.filter((id) => id !== reasonId)
            : [...reportFlow.state.reportReasonIds, reasonId];
          reportFlow.actions.setReportReasonIds(next);
        }}
        onChangeComment={reportFlow.actions.setReportComment}
        onSubmit={(payload) => {
          reportFlow.reportComplaintMutation.mutate(payload);
        }}
      />
      <StatusModal
        visible={reportFlow.state.reportSuccessVisible}
        title={i18n._('Спасибо')}
        description={i18n._('Жалоба отправлена модераторам.')}
        buttonLabel={i18n._('ОК')}
        onClose={() => reportFlow.actions.setReportSuccessVisible(false)}
        iconType='success'
        testIDPrefix='details-report-success-modal'
      />
      <StatusModal
        visible={reportFlow.state.reportErrorVisible}
        title={i18n._('Ошибка')}
        description={reportFlow.state.reportErrorMessage}
        buttonLabel={i18n._('Понятно')}
        onClose={() => reportFlow.actions.setReportErrorVisible(false)}
        iconType='error'
        testIDPrefix='details-report-error-modal'
      />
    </>
  );
});
