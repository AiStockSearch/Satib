import React, { useCallback, useMemo, useState } from 'react';
import { useTheme } from '@shopify/restyle';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { AppRestyleTheme } from '@/theme';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { draftToPreviewDetailsVm } from '@/screens/CreateListing/domain';

import type { ListingPreviewWizardProps } from './types';
import { createListingPreviewWizardStyles } from './styles';
import { ListingPreviewWizardView } from './screen';

export function ListingPreviewWizard(props: ListingPreviewWizardProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isAllCharacteristicsExpanded, setIsAllCharacteristicsExpanded] = useState(false);

  const previewUnavailableToast = useCallback(() => {
    showBriefHintToast(i18n._(t`Доступно после публикации`));
  }, [i18n, i18n.locale]);

  const vm = useMemo(
    () =>
      draftToPreviewDetailsVm({
        draft: props.draft,
        schema: props.schema,
        lang: props.lang,
        yesLabel: props.yesLabel,
        noLabel: props.noLabel,
        currencyCode: props.currencyCode,
        negotiableLabel: props.negotiableLabel,
      }),
    [
      props.currencyCode,
      props.draft,
      props.lang,
      props.negotiableLabel,
      props.noLabel,
      props.schema,
      props.yesLabel,
    ],
  );

  const chromeCopy = useMemo(
    () => ({
      questionTitle: i18n._(t`Спросите у продавца`),
      existingChatSectionTitle: i18n._(t`Переписка с продавцом`),
      openExistingChatLabel: i18n._(t`Открыть чат`),
      askReadOnlyHint: i18n._(t`Доступно после публикации`),
      similarTitle: i18n._(t`Похожие объявления`),
    }),
    [i18n, i18n.locale],
  );

  const listingDetailsUiCopy = useMemo(
    () => ({
      editSectionLabel: i18n._(t`Редактировать`),
      mainCallLabel: i18n._(t`Позвонить`),
      mainChatLabel: i18n._(t`Написать`),
      locationSectionTitle: i18n._(t`Расположение`),
      locationAddressPlaceholder: i18n._(t`Адрес не указан`),
      locationHintNoAddressButCoords: i18n._(
        t`Точка на карте соответствует объявлению. Откройте карту ниже, чтобы посмотреть расположение.`,
      ),
      locationHintDefault: i18n._(
        t`На карте отмечено место объявления. Нажмите «Показать на карте», чтобы приблизить и посмотреть точку.`,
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
      askLeaveReviewLabel: i18n._(t`Оставить отзыв`),
      askExistingChatEmptyPreview: i18n._(t`Сообщений пока нет`),
      askChatYouShortLabel: i18n._(t`Вы`),
      askChatSellerShortLabel: i18n._(t`Продавец`),
      askChatBuyerShortLabel: i18n._(t`Покупатель`),
      askChatOutgoingReadStatus: i18n._(t`Прочитано`),
      askChatOutgoingSentStatus: i18n._(t`Доставлено`),
      askChatIncomingUnreadStatus: i18n._(t`Не прочитано`),
      askChatIncomingReadStatus: i18n._(t`Прочитано`),
      similarEmptyMessage: i18n._(t`Похожие объявления пока не отображаются в предпросмотре.`),
    }),
    [i18n, i18n.locale],
  );

  const uiState = useMemo(
    () => ({
      activeImageIndex,
      isDescriptionExpanded,
      isAllCharacteristicsExpanded,
      seller: {
        id: '',
        name: i18n._(t`Вы`),
        avatarUri: undefined,
        ratingText: '',
        reviewsText: '',
        reviewsUrl: undefined,
        lastSeenText: '',
        replySpeedText: '',
      },
      listingMetaLine: '',
    }),
    [activeImageIndex, i18n, isAllCharacteristicsExpanded, isDescriptionExpanded],
  );

  const handlers = useMemo(
    () => ({
      onPressCall: previewUnavailableToast,
      onPressChat: previewUnavailableToast,
      onPressOpenMap: previewUnavailableToast,
      onPressSeller: previewUnavailableToast,
      onPressSellerReviews: previewUnavailableToast,
      onPressOpenExistingChat: previewUnavailableToast,
      onPressLeaveReview: previewUnavailableToast,
      onPressSimilarItem: () => previewUnavailableToast(),
      onToggleDescription: () => setIsDescriptionExpanded((v) => !v),
      onPressDescriptionImage: () => previewUnavailableToast(),
      onPressAllCharacteristics: () => setIsAllCharacteristicsExpanded((v) => !v),
      onSubmitQuestion: async () => previewUnavailableToast(),
      onActiveImageChange: setActiveImageIndex,
      onPressEditSeller: () => (props.onGoToStep ? props.onGoToStep(5) : previewUnavailableToast()),
      onPressEditCharacteristics: () => (props.onGoToStep ? props.onGoToStep(1) : previewUnavailableToast()),
      onPressEditDescription: () => (props.onGoToStep ? props.onGoToStep(3) : previewUnavailableToast()),
      onPressEditLocation: () => (props.onGoToStep ? props.onGoToStep(0) : previewUnavailableToast()),
    }),
    [previewUnavailableToast, props.onGoToStep],
  );

  const styles = useMemo(
    () =>
      createListingPreviewWizardStyles({
        backgroundCanvas: theme.colors.backgroundRegular,
        surface: theme.colors.backgroundSurface,
        border: theme.colors.borderSubtle,
      }),
    [theme.colors.backgroundRegular, theme.colors.backgroundSurface, theme.colors.borderSubtle],
  );

  return (
    <ListingPreviewWizardView
      testIDPrefix={props.testIDPrefix}
      vm={vm}
      listingDetailsUiCopy={listingDetailsUiCopy}
      chromeCopy={chromeCopy}
      uiState={uiState}
      handlers={handlers}
      styles={styles}
    />
  );
}

