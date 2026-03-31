import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { memo } from 'react';

import { ActionModal, ReviewReportModal, StatusModal } from '@/components/Modal';
import { useListingShare } from '@/hooks/useListingShare';
import type { AppStackParamList } from '@/navigation/types';

import { DetailsView } from './Details.screen';
import {
  useDetailsAskSellerFlow,
  useDetailsListingHandlers,
  useDetailsListingUiState,
  useDetailsReportComplaintFlow,
  useDetailsScreenData,
} from './hooks';

type Props = NativeStackScreenProps<AppStackParamList, 'Details'>;

export const DetailsScreen = memo(function DetailsScreen({ route, navigation }: Props) {
  const { itemId, title } = route.params;
  const { shareListing } = useListingShare();

  const screenData = useDetailsScreenData({ itemId, title, route, navigation });
  const { vm, vmForView, isFavorite, onPressFavorite, detailsQuery } = screenData;

  const ui = useDetailsListingUiState();

  const report = useDetailsReportComplaintFlow(itemId);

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

  return (
    <>
      <DetailsView
        isFavorite={isFavorite}
        vm={vmForView}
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
        onPressAllCharacteristics={handlers.onPressAllCharacteristics}
        onPressReport={handlers.onPressReport}
        onPressSimilarItem={handlers.onPressSimilarItem}
        onSubmitQuestion={askSeller.onSubmitQuestion}
        onActiveImageChange={ui.setActiveImageIndex}
      />
      <ActionModal
        visible={askSeller.askSuccessModalVisible}
        title='Сообщение отправлено'
        description='Ваше сообщение отправлено продавцу. Хотите перейти в чат и посмотреть ответ?'
        primaryLabel='Перейти в чат'
        secondaryLabel='Позже'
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
        title='Пожаловаться на объявление?'
        description='Мы проверим жалобу и примем меры при нарушении правил сервиса.'
        primaryLabel='Отправить жалобу'
        secondaryLabel='Отмена'
        onPrimaryPress={() => {
          report.setReportModalVisible(false);
          report.queueNextModal(() => report.setReportFormVisible(true));
        }}
        onSecondaryPress={() => report.setReportModalVisible(false)}
        testIDPrefix='listing-report'
      />
      <ReviewReportModal
        visible={report.reportFormVisible}
        title='Пожаловаться на объявление'
        reasonsTitle='Причина жалобы'
        reasonsEmptyHint='Выберите хотя бы одну причину'
        commentLabel='Комментарий'
        commentPlaceholder='Опишите причину жалобы'
        submitLabel='Отправить жалобу'
        cancelLabel='Отмена'
        reasons={report.LISTING_REPORT_REASONS}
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
        title='Жалоба отправлена'
        description='Спасибо! Мы получили вашу жалобу и проверим объявление в ближайшее время'
        buttonLabel='Готово'
        iconType='success'
        onClose={() => report.setReportSuccessVisible(false)}
        testIDPrefix='listing-report-success'
      />
    </>
  );
});
