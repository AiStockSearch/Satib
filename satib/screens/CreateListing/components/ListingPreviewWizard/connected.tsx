import React, { useCallback, useMemo, useState } from 'react';
import { useTheme } from '@shopify/restyle';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { AppRestyleTheme } from '@/theme';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { draftToPreviewDetailsVm, PreviewCardViewModelBuilder } from '@/screens/CreateListing/domain';
import { FAVORITES_DEFAULT_IMAGE_URI } from '@/constants/favorites';

import type { ListingPreviewWizardProps } from './types';
import { createListingPreviewWizardStyles } from './styles';
import { ListingPreviewWizardView } from './screen';

function hasValidPreviewPriceText(value: string): boolean {
  const text = value.trim();
  if (!text) return false;
  return !/nan/i.test(text);
}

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
        exchangeLabel: props.exchangeLabel,
        freeLabel: props.freeLabel,
        priceFromPrefix: props.priceFromPrefix,
        priceContactsMode: props.priceContactsMode,
      }),
    [
      props.currencyCode,
      props.draft,
      props.lang,
      props.negotiableLabel,
      props.exchangeLabel,
      props.freeLabel,
      props.priceFromPrefix,
      props.noLabel,
      props.priceContactsMode,
      props.schema,
      props.yesLabel,
    ],
  );

  const cardVm = useMemo(
    () =>
      PreviewCardViewModelBuilder.build({
        draft: props.draft,
        priceContactsMode: props.priceContactsMode,
        fallback: {
          defaultTitle: i18n._(t`Название объявления`),
          defaultPriceText: i18n._(t`Цена не указана`),
          defaultImageUri: FAVORITES_DEFAULT_IMAGE_URI,
          defaultSellerName: i18n._(t`Вы`),
          profileSellerName: props.profileSellerName,
          defaultSellerAvatarUri: props.profileSellerAvatarUri,
        },
        format: {
          currencyCode: props.currencyCode,
          freeLabel: props.freeLabel,
          exchangeLabel: props.exchangeLabel,
          negotiableLabel: props.negotiableLabel,
          priceFromPrefix: props.priceFromPrefix,
        },
      }),
    [
      i18n,
      i18n.locale,
      props.currencyCode,
      props.draft,
      props.exchangeLabel,
      props.freeLabel,
      props.negotiableLabel,
      props.priceFromPrefix,
      props.priceContactsMode,
      props.profileSellerName,
      props.profileSellerAvatarUri,
    ],
  );

  const vmWithCardFallback = useMemo(
    () => ({
      ...vm,
      title: cardVm.title,
      priceText: hasValidPreviewPriceText(vm.priceText) ? vm.priceText : cardVm.priceText,
      images:
        vm.images.length > 0
          ? vm.images
          : [
              {
                id: 'listing-preview-fallback-image',
                uri: cardVm.imageUri,
              },
            ],
    }),
    [cardVm.imageUri, cardVm.priceText, cardVm.title, vm],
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
        name: cardVm.sellerName,
        avatarUri: cardVm.sellerAvatarUri ? { uri: cardVm.sellerAvatarUri } : undefined,
        ratingText: props.profileSellerRatingText ?? '',
        reviewsText: props.profileSellerReviewsText ?? '',
        reviewsUrl: undefined,
        lastSeenText: '',
        replySpeedText: '',
      },
      listingMetaLine: '',
    }),
    [
      activeImageIndex,
      cardVm.sellerAvatarUri,
      cardVm.sellerName,
      isAllCharacteristicsExpanded,
      isDescriptionExpanded,
      props.profileSellerRatingText,
      props.profileSellerReviewsText,
    ],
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
      onPressEditSeller: () => (props.onGoToStep ? props.onGoToStep(6) : previewUnavailableToast()),
      onPressEditCharacteristics: () => (props.onGoToStep ? props.onGoToStep(2) : previewUnavailableToast()),
      onPressEditDescription: () => (props.onGoToStep ? props.onGoToStep(4) : previewUnavailableToast()),
      onPressEditLocation: () => (props.onGoToStep ? props.onGoToStep(1) : previewUnavailableToast()),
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
      vm={vmWithCardFallback}
      listingDetailsUiCopy={listingDetailsUiCopy}
      chromeCopy={chromeCopy}
      uiState={uiState}
      handlers={handlers}
      styles={styles}
    />
  );
}

