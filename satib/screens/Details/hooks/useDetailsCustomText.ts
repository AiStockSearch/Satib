import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useMemo } from 'react';

import type { ReviewReportReasonItem } from '@/components/Modal';
import type { ScreenOverlayCopy } from '@/components/Organisms/ScreenOverlayState';
import type { ListingDetailsUiCopy } from '@/components/Organisms/ListingDetailsContent';

import type { DetailsListingChromeCopy } from '../Details.types';
import { LISTING_REPORT_REASON_IDS, type ListingReportReasonId } from '../utils/listingReportComplaint';

export type DetailsCustomTextResult = {
  detailsOverlayCopy: ScreenOverlayCopy;
  listingChrome: DetailsListingChromeCopy;
  listingDetailsUiCopy: ListingDetailsUiCopy;
  listingReportReasons: ReviewReportReasonItem[];
  hooksCopy: {
    errorTitle: string;
    favoriteToggleError: string;
    sellerProfileStubTitle: string;
    sellerProfileStubMessage: string;
    askSeller: {
      fallbackSendError: string;
      missingChatId: string;
      badRequest400: string;
      forbidden403: string;
    };
    listingHandlers: {
      phoneUnavailableTitle: string;
      phoneUnavailableMessage: string;
      chatOpenErrorMessage: string;
      chatMissingIdMessage: string;
      mapUnavailableTitle: string;
      mapUnavailableMessage: string;
    };
    sellerReviewsForms: {
      zero: string;
      one: string;
      few: string;
      many: string;
    };
  };
};

export function useDetailsCustomText(): DetailsCustomTextResult {
  const { i18n } = useLingui();

  const listingReportReasons = useMemo<ReviewReportReasonItem[]>(() => {
    function labelForReason(id: ListingReportReasonId): string {
      switch (id) {
        case 'wrong-category':
          return i18n._(t`Неверная категория`);
        case 'fraud':
          return i18n._(t`Подозрение на мошенничество`);
        case 'false-info':
          return i18n._(t`Ложная информация`);
        case 'forbidden-content':
          return i18n._(t`Недопустимый контент`);
        case 'duplicate':
          return i18n._(t`Дубликат объявления`);
        case 'unavailable':
          return i18n._(t`Товар недоступен`);
        case 'other':
          return i18n._(t`Другое`);
        default: {
          const _exhaustive: never = id;
          return _exhaustive;
        }
      }
    }

    return LISTING_REPORT_REASON_IDS.map((id) => ({ id, label: labelForReason(id) }));
  }, [i18n]);

  const detailsOverlayCopy = useMemo<ScreenOverlayCopy>(
    () => ({
      emptyTitle: i18n._(t`Не удалось загрузить объявление`),
      emptySubtitle: i18n._(t`Проверьте сеть и нажмите «Обновить».`),
      initialLoadingTitle: i18n._(t`Загружаем объявление…`),
      initialLoadingSubtitle: i18n._(t`Это займёт несколько секунд`),
    }),
    [i18n]
  );

  const listingChrome = useMemo<DetailsListingChromeCopy>(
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

  const listingDetailsUiCopy = useMemo<ListingDetailsUiCopy>(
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

  const hooksCopy = useMemo<DetailsCustomTextResult['hooksCopy']>(
    () => ({
      errorTitle: i18n._(t`Ошибка`),
      favoriteToggleError: i18n._(t`Не удалось обновить избранное. Попробуйте ещё раз.`),
      sellerProfileStubTitle: i18n._(t`Профиль продавца`),
      sellerProfileStubMessage: i18n._(
        t`Переход на страницу продавца будет подключен отдельным экраном.`
      ),
      askSeller: {
        fallbackSendError: i18n._(t`Не удалось отправить сообщение. Попробуйте ещё раз.`),
        missingChatId: i18n._(
          t`Сервер не вернул идентификатор чата. Обновите приложение или повторите попытку позже.`
        ),
        badRequest400: i18n._(
          t`Не удалось отправить сообщение или открыть чат. Проверьте, что вы не автор объявления, и повторите позже.`
        ),
        forbidden403: i18n._(t`Чат недоступен (ограничение доступа или блокировка).`),
      },
      listingHandlers: {
        phoneUnavailableTitle: i18n._(t`Телефон недоступен`),
        phoneUnavailableMessage: i18n._(t`В ответе бэкенда нет номера телефона продавца.`),
        chatOpenErrorMessage: i18n._(t`Не удалось открыть чат. Попробуйте ещё раз.`),
        chatMissingIdMessage: i18n._(t`Сервер не вернул идентификатор чата. Попробуйте ещё раз.`),
        mapUnavailableTitle: i18n._(t`Карта недоступна`),
        mapUnavailableMessage: i18n._(t`Для объявления не указано расположение на карте.`),
      },
      sellerReviewsForms: {
        zero: i18n._(t`Нет отзывов`),
        one: i18n._(t`отзыв`),
        few: i18n._(t`отзыва`),
        many: i18n._(t`отзывов`),
      },
    }),
    [i18n]
  );

  return { detailsOverlayCopy, listingChrome, listingDetailsUiCopy, listingReportReasons, hooksCopy };
}

