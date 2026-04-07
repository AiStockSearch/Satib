import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { memo, useCallback, useMemo } from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { ScreenOverlayCopy } from '@/components/Organisms/ScreenOverlayState';
import { useListingShare } from '@/hooks/useListingShare';
import type { AppStackParamList } from '@/navigation/types';
import { navigateToNestedChatDialog } from '@/navigation/navigateToNestedChatDialog';

import { DetailsView } from './Details.screen';
import { buildDetailsOverlayMode } from './hooks/buildDetailsOverlayMode';
import { formatListingMetaLine } from './utils/formatListingMetaLine';
import {
  useDetailsAskSellerFlow,
  useDetailsExistingChatForAd,
  useDetailsListingHandlers,
  useDetailsListingUiState,
  useDetailsScreenData,
} from './hooks';

type Props = NativeStackScreenProps<AppStackParamList, 'Details'>;

export const DetailsScreen = memo(function DetailsScreen({ route, navigation }: Props) {
  const { i18n } = useLingui();
  const { itemId, title } = route.params;
  const { shareListing } = useListingShare();

  const screenData = useDetailsScreenData({ itemId, title, route, navigation });
  const { vm, vmForView, isFavorite, onPressFavorite, detailsQuery } = screenData;

  const ui = useDetailsListingUiState();

  const askSeller = useDetailsAskSellerFlow({
    itemId,
    sellerName: vm.seller.name,
    listingTitle: vm.title,
    navigation,
  });

  const existingChat = useDetailsExistingChatForAd(itemId);

  const handlers = useDetailsListingHandlers({
    navigation,
    itemId,
    vm,
    sellerPhone: detailsQuery.data?.seller.phone ?? undefined,
    shareListing,
    toggleAllCharacteristics: ui.toggleAllCharacteristics,
    existingChatId: existingChat.existingChatId,
  });

  const detailsOverlayMode = useMemo(() => buildDetailsOverlayMode(detailsQuery), [detailsQuery]);

  const detailsOverlayCopy = useMemo<ScreenOverlayCopy>(
    () => ({
      emptyTitle: i18n._(t`Не удалось загрузить объявление`),
      emptySubtitle: i18n._(t`Проверьте сеть и нажмите «Обновить».`),
      initialLoadingTitle: i18n._(t`Загружаем объявление…`),
      initialLoadingSubtitle: i18n._(t`Это займёт несколько секунд`),
    }),
    [i18n]
  );

  const listingChrome = useMemo(
    () => ({
      shareAccessibilityLabel: i18n._(t`Поделиться`),
      addFavoriteAccessibilityLabel: i18n._(t`Добавить в избранное`),
      removeFavoriteAccessibilityLabel: i18n._(t`Убрать из избранного`),
      questionTitle: i18n._(t`Спросите у продавца`),
      existingChatSectionTitle: i18n._(t`Переписка с продавцом`),
      openExistingChatLabel: i18n._(t`Открыть чат`),
      similarTitle: i18n._(t`Похожие объявления`),
    }),
    [i18n]
  );

  const listingDetailsUiCopy = useMemo(
    () => ({
      editSectionLabel: i18n._(t`Редактировать`),
      mainCallLabel: i18n._(t`Позвонить`),
      mainChatLabel: i18n._(t`Написать`),
      locationSectionTitle: i18n._(t`Расположение`),
      locationAddressPlaceholder: i18n._(t`Адрес не указан`),
      locationHintNoAddressButCoords: i18n._(
        t`Точка на карте соответствует объявлению. Откройте карту ниже, чтобы посмотреть расположение.`
      ),
      locationHintDefault: i18n._(
        t`На карте отмечено место объявления. Нажмите «Показать на карте», чтобы приблизить и посмотреть точку.`
      ),
      locationOpenMap: i18n._(t`Показать на карте`),
      locationMapUnavailable: i18n._(t`Карта недоступна`),
      descriptionSectionTitle: i18n._(t`Описание`),
      descriptionEmpty: i18n._(t`Описание не указано.`),
      descriptionExpand: i18n._(t`Читать полностью`),
      descriptionCollapse: i18n._(t`Свернуть`),
      descriptionImagePreviewCloseLabel: i18n._(t`Закрыть`),
      descriptionImageOpenPreviewA11yLabel: i18n._(t`Открыть изображение во весь экран`),
      characteristicsSectionTitle: i18n._(t`Характеристики`),
      characteristicsShowAll: i18n._(t`Все характеристики`),
      characteristicsCollapse: i18n._(t`Свернуть характеристики`),
      sellerSectionTitle: i18n._(t`Продавец`),
      sellerRatingMissing: i18n._(t`Рейтинг отсутствует`),
      sellerReviewsDefault: i18n._(t`Отзывы о продавце`),
      sellerLastSeenMissing: i18n._(t`Активность не указана`),
      sellerReplyMissing: i18n._(t`Скорость ответа не указана`),
      heroNoMedia: i18n._(t`Медиафайлы отсутствуют`),
      askInputPlaceholder: i18n._(t`Здравствуйте!`),
      askExistingChatEmptyPreview: i18n._(t`Сообщений пока нет`),
      askChatYouShortLabel: i18n._(t`Вы`),
      askChatSellerShortLabel: i18n._(t`Продавец`),
      askChatBuyerShortLabel: i18n._(t`Покупатель`),
      askChatOutgoingReadStatus: i18n._(t`Прочитано`),
      askChatOutgoingSentStatus: i18n._(t`Доставлено`),
      askChatIncomingUnreadStatus: i18n._(t`Не прочитано`),
      askChatIncomingReadStatus: i18n._(t`Прочитано`),
      askLeaveReviewLabel: i18n._(t`Оставить отзыв`),
      similarEmptyMessage: i18n._(
        t`Похожих объявлений пока нет — блок заполняется, когда бэкенд отдаёт список в ответе карточки.`
      ),
    }),
    [i18n]
  );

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

  const locationAddressLine = (vmForView.locationTitle ?? '').trim();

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
    navigateToNestedChatDialog(navigation, { chatId: id, title, listingId: itemId });
  }, [existingChat.existingChatId, navigation, vm.seller.name, vm.title]);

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
    </>
  );
});
