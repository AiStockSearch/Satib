import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { memo, useCallback, useMemo } from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { ActionModal, ReviewReportModal, StatusModal } from '@/components/Modal';
import type { ScreenOverlayCopy } from '@/components/Organisms/ScreenOverlayState';
import { useListingShare } from '@/hooks/useListingShare';
import type { AppStackParamList } from '@/navigation/types';

import { DetailsView } from './Details.screen';
import { buildDetailsOverlayMode } from './hooks/buildDetailsOverlayMode';
import { formatListingMetaLine } from './utils/formatListingMetaLine';
import { buildLocalizedListingReportReasonCatalog } from './utils/listingReportComplaint';
import {
  useDetailsAskSellerFlow,
  useDetailsListingHandlers,
  useDetailsListingUiState,
  useDetailsReportComplaintFlow,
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

  const listingReportReasonCatalog = useMemo(
    () => buildLocalizedListingReportReasonCatalog(i18n),
    [i18n]
  );

  const report = useDetailsReportComplaintFlow(itemId, listingReportReasonCatalog);

  const askSeller = useDetailsAskSellerFlow({
    itemId,
    sellerName: vm.seller.name,
    navigation,
  });

  const handlers = useDetailsListingHandlers({
    navigation,
    itemId,
    vm,
    sellerPhone: detailsQuery.data?.seller.phone ?? undefined,
    shareListing,
    onPressReport: report.onPressReport,
    toggleAllCharacteristics: ui.toggleAllCharacteristics,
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

  const askSuccessModalCopy = useMemo(
    () => ({
      title: i18n._(t`Сообщение отправлено`),
      description: i18n._(
        t`Ваше сообщение отправлено продавцу. Хотите перейти в чат и посмотреть ответ?`
      ),
      primaryLabel: i18n._(t`Перейти в чат`),
      secondaryLabel: i18n._(t`Позже`),
    }),
    [i18n]
  );

  const reportIntroModalCopy = useMemo(
    () => ({
      title: i18n._(t`Пожаловаться на объявление?`),
      description: i18n._(t`Мы проверим жалобу и примем меры при нарушении правил сервиса.`),
      primaryLabel: i18n._(t`Отправить жалобу`),
      secondaryLabel: i18n._(t`Отмена`),
    }),
    [i18n]
  );

  const reportFormModalCopy = useMemo(
    () => ({
      title: i18n._(t`Пожаловаться на объявление`),
      reasonsTitle: i18n._(t`Причина жалобы`),
      reasonsEmptyHint: i18n._(t`Выберите хотя бы одну причину`),
      commentLabel: i18n._(t`Комментарий`),
      commentPlaceholder: i18n._(t`Опишите причину жалобы`),
      submitLabel: i18n._(t`Отправить жалобу`),
      cancelLabel: i18n._(t`Отмена`),
    }),
    [i18n]
  );

  const reportSuccessModalCopy = useMemo(
    () => ({
      title: i18n._(t`Жалоба отправлена`),
      description: i18n._(
        t`Спасибо! Мы получили вашу жалобу и проверим объявление в ближайшее время`
      ),
      buttonLabel: i18n._(t`Готово`),
    }),
    [i18n]
  );

  const reportErrorModalCopy = useMemo(
    () => ({
      title: i18n._(t`Не удалось отправить жалобу`),
      primaryLabel: i18n._(t`Понятно`),
      secondaryLabel: i18n._(t`Закрыть`),
    }),
    [i18n]
  );

  const listingChrome = useMemo(
    () => ({
      shareAccessibilityLabel: i18n._(t`Поделиться`),
      addFavoriteAccessibilityLabel: i18n._(t`Добавить в избранное`),
      removeFavoriteAccessibilityLabel: i18n._(t`Убрать из избранного`),
      questionTitle: i18n._(t`Спросите у продавца`),
      similarTitle: i18n._(t`Похожие объявления`),
    }),
    [i18n]
  );

  const listingDetailsUiCopy = useMemo(
    () => ({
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
      askReportLabel: i18n._(t`Пожаловаться`),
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
        onPressReport={handlers.onPressReport}
        onPressSimilarItem={handlers.onPressSimilarItem}
        onSubmitQuestion={askSeller.onSubmitQuestion}
        onActiveImageChange={ui.setActiveImageIndex}
      />
      <ActionModal
        visible={askSeller.askSuccessModalVisible}
        title={askSuccessModalCopy.title}
        description={askSuccessModalCopy.description}
        primaryLabel={askSuccessModalCopy.primaryLabel}
        secondaryLabel={askSuccessModalCopy.secondaryLabel}
        onPrimaryPress={() => {
          askSeller.setAskSuccessModalVisible(false);
          askSeller.onOpenQuestionThread();
        }}
        onSecondaryPress={() => {
          askSeller.setAskSuccessModalVisible(false);
          askSeller.setAskFlowChatId(null);
        }}
        testIDPrefix='listing-ask-seller-success'
      />
      <ActionModal
        visible={report.reportModalVisible}
        title={reportIntroModalCopy.title}
        description={reportIntroModalCopy.description}
        primaryLabel={reportIntroModalCopy.primaryLabel}
        secondaryLabel={reportIntroModalCopy.secondaryLabel}
        onPrimaryPress={() => {
          report.setReportModalVisible(false);
          report.queueNextModal(() => report.setReportFormVisible(true));
        }}
        onSecondaryPress={() => report.setReportModalVisible(false)}
        testIDPrefix='listing-report'
      />
      <ReviewReportModal
        visible={report.reportFormVisible}
        title={reportFormModalCopy.title}
        reasonsTitle={reportFormModalCopy.reasonsTitle}
        reasonsEmptyHint={reportFormModalCopy.reasonsEmptyHint}
        commentLabel={reportFormModalCopy.commentLabel}
        commentPlaceholder={reportFormModalCopy.commentPlaceholder}
        submitLabel={reportFormModalCopy.submitLabel}
        cancelLabel={reportFormModalCopy.cancelLabel}
        reasons={report.listingReportReasons}
        submitLoading={report.reportComplaintMutation.isPending}
        selectedReasonIds={report.reportReasonIds}
        comment={report.reportComment}
        onClose={() => report.setReportFormVisible(false)}
        onToggleReason={(reasonId) => {
          report.setReportReasonIds((prev) => (
            prev.includes(reasonId) ? prev.filter((id) => id !== reasonId) : [...prev, reasonId]
          ));
        }}
        onChangeComment={report.setReportComment}
        onSubmit={(payload) => {
          report.reportComplaintMutation.mutate(payload);
        }}
        onCancel={() => report.setReportFormVisible(false)}
      />
      <StatusModal
        visible={report.reportSuccessVisible}
        title={reportSuccessModalCopy.title}
        description={reportSuccessModalCopy.description}
        buttonLabel={reportSuccessModalCopy.buttonLabel}
        iconType='success'
        onClose={() => report.setReportSuccessVisible(false)}
        testIDPrefix='listing-report-success'
      />
      <ActionModal
        visible={report.reportErrorVisible}
        title={reportErrorModalCopy.title}
        description={report.reportErrorMessage}
        primaryLabel={reportErrorModalCopy.primaryLabel}
        secondaryLabel={reportErrorModalCopy.secondaryLabel}
        onPrimaryPress={() => {
          report.setReportErrorVisible(false);
          report.setReportErrorMessage('');
        }}
        onSecondaryPress={() => {
          report.setReportErrorVisible(false);
          report.setReportErrorMessage('');
        }}
        testIDPrefix='listing-report-error'
      />
    </>
  );
});
