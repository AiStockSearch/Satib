import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useMemo } from 'react';

import {
  LISTING_WIZARD_DESCRIPTION_MAX_LEN,
  type ListingWizardStepIndex,
} from '@/features/listing-wizard';

import type { PublishLogEntry } from '../domain/publishEvents/types';

import type { ListingWizardStepVm } from '../CreateListing.types';
import type { VehicleCascadeCopy } from '@/features/vehicle-attributes';

export type CreateListingCustomText = {
  steps: ListingWizardStepVm[];
  toasts: {
    geolocationFailed: string;
    hydrationMissingListItem: string;
    needCategory: string;
    needFullCategoryPath: string;
    fillTitleAndCategory: string;
    pickAddressOnMap: string;
    waitCharacteristicsLoading: string;
    characteristicsLoadError: string;
    fillRequiredCharacteristics: string;
    addMinPhotos: string;
    enterMinDescriptionLen: string;
    fillPrice: string;
    fillContactDetails: string;
  };
  moderationModal: {
    title: string;
    description: string;
    buttonLabel: string;
  };
  adBlockedModal: {
    title: string;
    /** Если сервер не прислал текст, показываем этот fallback в описании модалки. */
    fallbackDescription: string;
    buttonLabel: string;
  };
  reverseGeocodeLimitModal: {
    title: string;
    description: string;
    buttonLabel: string;
  };
  publishProgressModal: {
    confirmTitle: string;
    confirmDescription: string;
    yesLabel: string;
    noLabel: string;
    runTitle: string;
    closeRunLabel: string;
    retryRunLabel: string;
    errorSourceServer: string;
    errorSourceNetwork: string;
    errorSourceValidation: string;
    stageLabelMedia: string;
    stageLabelPersist: string;
    stageLabelValidation: string;
    intentCreateLabel: string;
    intentUpdateLabel: string;
    formatHttpLine: (code: number) => string;
    formatLogLine: (entry: PublishLogEntry) => string;
  };
  resumeDraftDialog: {
    title: string;
    description: string;
    continueLabel: string;
    startNewLabel: string;
  };
  step0: {
    titleLabel: string;
    titlePlaceholder: string;
    titleMinLengthHint: string;
    categoryRowLabel: string;
    subcategoryRowLabel: string;
    subcategoryRowPlaceholder: string;
    modalSlot0Title: string;
    modalSlot1Title: string;
    modalSlot2Title: string;
    refineCategoryRowLabel: string;
    closeLabel: string;
    categoryModalSearchPlaceholder: string;
    retryLabel: string;
    goHomeLabel: string;
    treeLoadErrorDescription: string;
  };
  step1: {
    searchPlaceholder: string;
    searchAccessibilityLabel: string;
    markerHint: string;
    myLocationHint: string;
    mapUnavailableHint: string;
    addressModalTitle: string;
    addressModalSubtitle: string;
    addressFieldPostal: string;
    addressFieldRegion: string;
    addressFieldCity: string;
    addressFieldDistrict: string;
    addressFieldStreet: string;
    addressFieldHouse: string;
    addressModalSubmitLabel: string;
    addressModalCancelLabel: string;
    addressModalCloseLabel: string;
    addressModalGeocodeNotFound: string;
    addressModalGeocodeEmpty: string;
    openAddressEditorAccessibilityLabel: string;
  };
  step2: {
    emptyTitle: string;
    emptyDescription: string;
    errorTitle: string;
    retryLabel: string;
    yesLabel: string;
    noLabel: string;
    pickValueTitle: string;
    pickValueSearchPlaceholder: string;
    applyLabel: string;
    closeLabel: string;
    inputValueTitle: string;
    inputSubmitLabel: string;
    inputCancelLabel: string;
    requiredFieldErrorText: string;
    invalidNumberErrorText: string;
    vehicleCascade: VehicleCascadeCopy;
  };
  step3: {
    title: string;
    hint: string;
    photosPickLabel: string;
    photosPickHint: string;
    addPhotoTileTitleLines: [string, string];
    videoPickLabel: string;
    videoPickHint: string;
    addVideoTileTitleLines: [string, string];
    closeLabel: string;
    cameraLabel: string;
    galleryLabel: string;
    videoCameraLabel: string;
    videoGalleryLabel: string;
    removeLabel: string;
    compressingLabel: string;
    coverBadgeLabel: string;
  };
  step4: {
    placeholder: string;
    minLengthHint: string;
    countText: (n: number) => string;
  };
  step5: {
    priceTabLabel: string;
    freeTabLabel: string;
    exchangeTabLabel: string;
    modeHintPrice?: string;
    modeHintFree?: string;
    modeHintExchange?: string;
    modeHintNegotiable?: string;
    priceLabel: string;
    pricePlaceholder: string;
    currencyLabel: string;
    currencyOptions: {
      UZS: string;
      KZT: string;
      TJS: string;
      USD: string;
    };
    negotiableLabel: string;
    contactPhoneLabel: string;
    contactPhonePlaceholder: string;
  };
  step6: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
  };
  step7: {
    titleLabel: string;
    categoryLabel: string;
    locationLabel: string;
    descriptionLabel: string;
    priceLabel: string;
    contactsLabel: string;
    contactNameLabel: string;
    contactEmailLabel: string;
    contactPhoneLabel: string;
    realtyHelpLabel: string;
  };
  misc: {
    yesLabel: string;
    noLabel: string;
    currencyCode: string;
    negotiableLabel: string;
    /** Префикс строки цены при фиксированной сумме &gt; 0 («Цена от …»). */
    priceFromPrefix: string;
    step2GenericErrorText: string;
    headerGoHomeAccessibilityLabel: string;
  };
};

export function useCreateListingCustomText(): CreateListingCustomText {
  const { i18n } = useLingui();

  const steps = useMemo<ListingWizardStepVm[]>(
    () => [
      { index: 0 as ListingWizardStepIndex, title: i18n._(t`Выбор категории`), testID: 'listing-wizard-step-0' },
      { index: 1 as ListingWizardStepIndex, title: i18n._(t`Адрес на карте`), testID: 'listing-wizard-step-1' },
      { index: 2 as ListingWizardStepIndex, title: i18n._(t`Характеристики`), testID: 'listing-wizard-step-2' },
      { index: 3 as ListingWizardStepIndex, title: i18n._(t`Фотографии`), testID: 'listing-wizard-step-3' },
      { index: 4 as ListingWizardStepIndex, title: i18n._(t`Описание`), testID: 'listing-wizard-step-4' },
      { index: 5 as ListingWizardStepIndex, title: i18n._(t`Цена и контакты`), testID: 'listing-wizard-step-5' },
      { index: 6 as ListingWizardStepIndex, title: i18n._(t`Контакты`), testID: 'listing-wizard-step-6' },
      { index: 7 as ListingWizardStepIndex, title: i18n._(t`Превью`), testID: 'listing-wizard-step-7' },
    ],
    [i18n, i18n.locale],
  );

  const toasts = useMemo(
    () => ({
      geolocationFailed: i18n._(t`Не удалось определить местоположение`),
      hydrationMissingListItem: i18n._(t`Не удалось загрузить данные объявления`),
      needCategory: i18n._(t`Сначала выберите категорию`),
      needFullCategoryPath: i18n._(t`Сначала выберите полный путь категории`),
      fillTitleAndCategory: i18n._(t`Заполните название и выберите категорию`),
      pickAddressOnMap: i18n._(t`Укажите адрес на карте`),
      waitCharacteristicsLoading: i18n._(t`Подождите, пока загрузятся характеристики`),
      characteristicsLoadError: i18n._(t`Не удалось загрузить характеристики`),
      fillRequiredCharacteristics: i18n._(t`Заполните обязательные характеристики`),
      addMinPhotos: i18n._(t`Добавьте фото`),
      enterMinDescriptionLen: i18n._(t`Введите не менее 5 символов`),
      fillPrice: i18n._(t`Заполните цену`),
      fillContactDetails: i18n._(t`Заполните контактные данные`),
    }),
    [i18n, i18n.locale],
  );

  const moderationModal = useMemo(
    () => ({
      title: i18n._(t`Объявление на модерации`),
      description: i18n._(t`Мы проверим объявление и опубликуем его после проверки.`),
      buttonLabel: i18n._(t`Понятно`),
    }),
    [i18n, i18n.locale],
  );

  const adBlockedModal = useMemo(
    () => ({
      title: i18n._(t`Объявление заблокировано`),
      fallbackDescription: i18n._(t`Редактирование недоступно. Обратитесь в поддержку, если считаете это ошибкой.`),
      buttonLabel: i18n._(t`Понятно`),
    }),
    [i18n, i18n.locale],
  );

  const reverseGeocodeLimitModal = useMemo(
    () => ({
      title: i18n._(t`Не удалось получить адрес по карте`),
      description: i18n._(
        t`Сервис геокодинга временно недоступен (лимит запросов). Точка на карте сохранена. Повторите попытку примерно через час.`,
      ),
      buttonLabel: i18n._(t`Понятно`),
    }),
    [i18n, i18n.locale],
  );

  const publishProgressModal = useMemo(
    () => ({
      confirmTitle: i18n._(t`Опубликовать объявление?`),
      confirmDescription: i18n._(t`После отправки объявление уйдёт на модерацию.`),
      yesLabel: i18n._(t`Да, опубликовать`),
      noLabel: i18n._(t`Нет`),
      runTitle: i18n._(t`Публикация…`),
      closeRunLabel: i18n._(t`Закрыть`),
      retryRunLabel: i18n._(t`Повторить`),
      errorSourceServer: i18n._(t`Ответ сервера`),
      errorSourceNetwork: i18n._(t`Сеть или нет соединения`),
      errorSourceValidation: i18n._(t`Проверка данных`),
      stageLabelMedia: i18n._(t`Медиа`),
      stageLabelPersist: i18n._(t`Сохранение`),
      stageLabelValidation: i18n._(t`Проверка данных`),
      intentCreateLabel: i18n._(t`Создание`),
      intentUpdateLabel: i18n._(t`Обновление`),
      formatHttpLine: (code: number): string => i18n._(t`HTTP {code}`, { code }),
      formatLogLine: (entry: PublishLogEntry): string => {
        const p = entry.messageParams ?? {};

        const mediaUploadFailureDetail = (key: string): string => {
          switch (key) {
            case 'copy_failed':
              return i18n._(t`не удалось скопировать файл`);
            case 'unsupported_uri_scheme':
              return i18n._(t`неподдерживаемый тип ссылки на файл`);
            case 'unsupported_mime_type':
              return i18n._(t`неподдерживаемый формат файла`);
            case 'upload_failed':
              return i18n._(t`сбой загрузки на сервер`);
            default:
              return i18n._(t`ошибка загрузки`);
          }
        };

        const persistHttpFailureDetail = (key: string): string => {
          switch (key) {
            case 'http_401':
              return i18n._(t`требуется повторный вход`);
            case 'http_403':
              return i18n._(t`доступ запрещён`);
            case 'http_5xx':
              return i18n._(t`ошибка сервера`);
            case 'http_4xx':
              return i18n._(t`ошибка запроса`);
            case 'http_error':
              return i18n._(t`сетевая ошибка`);
            default:
              return i18n._(t`не удалось сохранить`);
          }
        };

        const persistBlockedReasonDetail = (key: string): string => {
          switch (key) {
            case 'missing_location':
              return i18n._(t`не указано местоположение`);
            case 'missing_country_code':
              return i18n._(t`не указана страна`);
            case 'unknown_region':
              return i18n._(t`не удалось определить регион`);
            case 'missing_category':
              return i18n._(t`не выбрана категория`);
            case 'missing_city_name':
              return i18n._(t`не указан город`);
            case 'missing_uploader':
              return i18n._(t`загрузка файлов недоступна`);
            case 'missing_uploaded_refs':
              return i18n._(t`нет ссылок на загруженные файлы`);
            default:
              return i18n._(t`сохранение невозможно`);
          }
        };

        switch (entry.messageKey) {
          case 'listing.publishLog.publish_started':
            return i18n._(t`Начало публикации: фото {photosCount}, видео {videosCount}`, {
              photosCount: p.photosCount ?? 0,
              videosCount: p.videosCount ?? 0,
            });
          case 'listing.publishLog.publish_full_retry_started':
            return i18n._(t`Повторная отправка объявления…`);
          case 'listing.publishLog.retry_started':
            return i18n._(t`Повторная загрузка: не удалось передать {failedCount} файл(ов)`, {
              failedCount: p.failedCount ?? 0,
            });
          case 'listing.publishLog.media_prepare':
            return i18n._(t`Подготовка медиа: всего {total}`, { total: p.total ?? 0 });
          case 'listing.publishLog.media_item_ok': {
            const mediaKindLabel =
              p.mediaKind === 'photo' ? i18n._(t`фото`) : i18n._(t`видео`);
            return i18n._(t`Файл {index} ({mediaKind}) загружен`, {
              index: p.index ?? 0,
              mediaKind: mediaKindLabel,
            });
          }
          case 'listing.publishLog.media_item_fail': {
            const mediaKindLabel =
              p.mediaKind === 'photo' ? i18n._(t`фото`) : i18n._(t`видео`);
            const errorDetail = mediaUploadFailureDetail(String(p.errorKey ?? 'unknown'));
            return i18n._(t`Файл {index} ({mediaKind}): {errorDetail}`, {
              index: p.index ?? 0,
              mediaKind: mediaKindLabel,
              errorDetail,
            });
          }
          case 'listing.publishLog.media_batch_summary':
            return i18n._(t`Медиа: загружено {uploaded}, ошибок {failed}, всего {total}`, {
              uploaded: p.uploaded ?? 0,
              failed: p.failed ?? 0,
              total: p.total ?? 0,
            });
          case 'listing.publishLog.persist_started': {
            const intentLabel =
              p.intent === 'update' ? i18n._(t`обновление`) : i18n._(t`создание`);
            return i18n._(t`Сохранение объявления ({intent})…`, { intent: intentLabel });
          }
          case 'listing.publishLog.persist_success': {
            const intentLabel =
              p.intent === 'update' ? i18n._(t`обновление`) : i18n._(t`создание`);
            return i18n._(t`Объявление сохранено ({intent})`, { intent: intentLabel });
          }
          case 'listing.publishLog.persist_failed': {
            const intentLabel =
              p.intent === 'update' ? i18n._(t`обновление`) : i18n._(t`создание`);
            const failureDetail = persistHttpFailureDetail(String(p.failureKey ?? 'unknown'));
            const httpStatusRaw = p.httpStatus;
            const httpStatusLabel =
              httpStatusRaw != null && String(httpStatusRaw).trim() !== ''
                ? String(httpStatusRaw)
                : '—';
            return i18n._(t`Ошибка сохранения ({intent}): {failureDetail} (HTTP {httpStatus})`, {
              intent: intentLabel,
              failureDetail,
              httpStatus: httpStatusLabel,
            });
          }
          case 'listing.publishLog.persist_blocked': {
            const intentLabel =
              p.intent === 'update' ? i18n._(t`обновление`) : i18n._(t`создание`);
            const reasonDetail = persistBlockedReasonDetail(String(p.reasonKey ?? 'unknown'));
            return i18n._(t`Сохранение заблокировано ({intent}): {reasonDetail}`, {
              intent: intentLabel,
              reasonDetail,
            });
          }
          case 'listing.publishLog.upload_skipped_no_uploader':
            return i18n._(t`Загрузка медиа пропущена (нет загрузчика), файлов: {total}`, {
              total: p.total ?? 0,
            });
          default:
            return i18n._(t`Событие публикации`);
        }
      },
    }),
    [i18n, i18n.locale],
  );

  const resumeDraftDialog = useMemo(
    () => ({
      title: i18n._(t`Продолжить подачу объявления?`),
      description: i18n._(t`У вас есть незавершенное объявление. Продолжить его или начать новое?`),
      continueLabel: i18n._(t`Продолжить`),
      startNewLabel: i18n._(t`Новое объявление`),
    }),
    [i18n, i18n.locale],
  );

  const step1 = useMemo(
    () => ({
      searchPlaceholder: i18n._(t`Адрес или место`),
      searchAccessibilityLabel: i18n._(t`Поиск адреса`),
      markerHint: i18n._(t`Выбранная точка на карте`),
      myLocationHint: i18n._(t`Моё местоположение`),
      mapUnavailableHint: i18n._(t`Карта временно недоступна. Используйте поиск адреса.`),
      addressModalTitle: i18n._(t`Адрес объявления`),
      addressModalSubtitle: i18n._(
        t`Заполните поля и нажмите кнопку внизу экрана — мы найдём точку на карте по адресу (OpenStreetMap). При необходимости уточните место перетаскиванием маркера.`,
      ),
      addressFieldPostal: i18n._(t`Индекс`),
      addressFieldRegion: i18n._(t`Регион / субъект`),
      addressFieldCity: i18n._(t`Город`),
      addressFieldDistrict: i18n._(t`Район`),
      addressFieldStreet: i18n._(t`Улица`),
      addressFieldHouse: i18n._(t`Дом, корпус`),
      addressModalSubmitLabel: i18n._(t`Показать на карте`),
      addressModalGeocodeNotFound: i18n._(
        t`Точку на карте не удалось найти. Уточните город и улицу или выберите место на карте.`,
      ),
      addressModalGeocodeEmpty: i18n._(t`Введите хотя бы город или улицу, чтобы найти точку.`),
      addressModalCancelLabel: i18n._(t`Сбросить`),
      addressModalCloseLabel: i18n._(t`Закрыть`),
      openAddressEditorAccessibilityLabel: i18n._(t`Открыть полный адрес для правки`),
    }),
    [i18n, i18n.locale],
  );

  const step0 = useMemo(
    () => ({
      titleLabel: i18n._(t`Название объявления`),
      titlePlaceholder: i18n._(t`Укажите название. Это заголовок вашего объявления.`),
      titleMinLengthHint: i18n._(t`Минимум 5 символов`),
      categoryRowLabel: i18n._(t`Категория`),
      subcategoryRowLabel: i18n._(t`Подкатегория`),
      subcategoryRowPlaceholder: i18n._(t`Выберите`),
      modalSlot0Title: i18n._(t`Выбор категории`),
      modalSlot1Title: i18n._(t`Подкатегория`),
      modalSlot2Title: i18n._(t`Уточнение категории`),
      refineCategoryRowLabel: i18n._(t`Уточнение`),
      closeLabel: i18n._(t`Закрыть`),
      categoryModalSearchPlaceholder: i18n._(t`Поиск по категориям…`),
      retryLabel: i18n._(t`Повторить`),
      goHomeLabel: i18n._(t`На главную`),
      treeLoadErrorDescription: i18n._(t`Не удалось загрузить категории`),
    }),
    [i18n, i18n.locale],
  );

  const step2 = useMemo(
    () => ({
      emptyTitle: i18n._(t`Нет характеристик`),
      emptyDescription: i18n._(t`Для этой категории нет дополнительных полей.`),
      errorTitle: i18n._(t`Не удалось загрузить характеристики`),
      retryLabel: i18n._(t`Повторить`),
      yesLabel: i18n._(t`Да`),
      noLabel: i18n._(t`Нет`),
      pickValueTitle: i18n._(t`Выберите значение`),
      pickValueSearchPlaceholder: i18n._(t`Поиск...`),
      applyLabel: i18n._(t`Применить`),
      closeLabel: i18n._(t`Закрыть`),
      inputValueTitle: i18n._(t`Введите значение`),
      inputSubmitLabel: i18n._(t`Применить`),
      inputCancelLabel: i18n._(t`Отмена`),
      requiredFieldErrorText: i18n._(t`Обязательное поле`),
      invalidNumberErrorText: i18n._(t`Введите корректное числовое значение`),
      vehicleCascade: {
        kindLabel: i18n._(t`Вид транспорта`),
        yearLabel: i18n._(t`Год выпуска`),
        makeLabel: i18n._(t`Марка`),
        modelLabel: i18n._(t`Модель`),
        emptyList: i18n._(t`Не удалось загрузить список`),
        retryLabel: i18n._(t`Повторить`),
        kindAuto: i18n._(t`Легковой`),
        kindTruck: i18n._(t`Грузовой`),
        kindMoto: i18n._(t`Мото`),
        kindBoat: i18n._(t`Водный`),
        modalKindTitle: i18n._(t`Вид транспорта`),
        modalYearTitle: i18n._(t`Год выпуска`),
        modalMakeTitle: i18n._(t`Марка`),
        modalModelTitle: i18n._(t`Модель`),
      },
    }),
    [i18n, i18n.locale],
  );

  const step3 = useMemo(
    () => ({
      title: i18n._(t`Фотографии`),
      hint: i18n._(t`Первое фото будет на обложке объявления. Перетащите, чтобы изменить порядок`),
      photosPickLabel: i18n._(t`Добавьте фото`),
      photosPickHint: i18n._(t`Минимальный размер 200×200, форматы .jpeg .jpg .heic .png, до 20 МБ`),
      addPhotoTileTitleLines: [i18n._(t`Добавить`), i18n._(t`фото`)] as [string, string],
      videoPickLabel: i18n._(t`Добавьте видеообзор`),
      videoPickHint: i18n._(t`MP4 · до 150 МБ · до 1080p · автооптимизация`),
      addVideoTileTitleLines: [i18n._(t`Добавить`), i18n._(t`видео`)] as [string, string],
      closeLabel: i18n._(t`Закрыть`),
      cameraLabel: i18n._(t`Камера`),
      galleryLabel: i18n._(t`Библиотека фотографий`),
      videoCameraLabel: i18n._(t`Камера`),
      videoGalleryLabel: i18n._(t`Галерея видео`),
      removeLabel: i18n._(t`Удалить`),
      compressingLabel: i18n._(t`Обработка…`),
      coverBadgeLabel: i18n._(t`Обложка`),
    }),
    [i18n, i18n.locale],
  );

  const step4 = useMemo(
    () => ({
      placeholder: i18n._(t`Опишите подробности вашего объявления`),
      minLengthHint: i18n._(t`Введите не менее 5 символов`),
      countText: (n: number) =>
        `${Math.min(n, LISTING_WIZARD_DESCRIPTION_MAX_LEN)}/${LISTING_WIZARD_DESCRIPTION_MAX_LEN}`,
    }),
    [i18n, i18n.locale],
  );

  const step5 = useMemo(
    () => ({
      priceTabLabel: i18n._(t`Цена`),
      freeTabLabel: i18n._(t`Бесплатно`),
      exchangeTabLabel: i18n._(t`Обмен`),
      modeHintPrice: i18n._(t`Укажите цену за 1 шт. Если точная цена не важна — включите «Договорная цена».`),
      modeHintFree: i18n._(t`Покупатель увидит, что вы отдаёте товар бесплатно. Цена не потребуется.`),
      modeHintExchange: i18n._(t`Покупатель увидит «Обмен». Детали можно указать в описании.`),
      modeHintNegotiable: i18n._(t`Покупатель увидит «Договорная цена».`),
      priceLabel: i18n._(t`Цена за 1 шт`),
      pricePlaceholder: i18n._(t`0`),
      currencyLabel: i18n._(t`Валюта`),
      currencyOptions: {
        UZS: i18n._(t`сум`),
        KZT: i18n._(t`тенге`),
        TJS: i18n._(t`сомони`),
        USD: i18n._(t`доллар`),
      },
      negotiableLabel: i18n._(t`Договорная цена`),
      contactPhoneLabel: i18n._(t`Телефон`),
      contactPhonePlaceholder: i18n._(t`+998…`),
    }),
    [i18n, i18n.locale],
  );

  const step6 = useMemo(
    () => ({
      nameLabel: i18n._(t`Контактное лицо`),
      namePlaceholder: i18n._(t`Введите имя`),
      emailLabel: i18n._(t`Электронная почта`),
      emailPlaceholder: i18n._(t`example@mail.com`),
      phoneLabel: i18n._(t`Номер телефона`),
    }),
    [i18n, i18n.locale],
  );

  const step7 = useMemo(
    () => ({
      titleLabel: i18n._(t`Название`),
      categoryLabel: i18n._(t`Категория`),
      locationLabel: i18n._(t`Адрес`),
      descriptionLabel: i18n._(t`Описание`),
      priceLabel: i18n._(t`Цена`),
      contactsLabel: i18n._(t`Контакты`),
      contactNameLabel: i18n._(t`Контактное лицо`),
      contactEmailLabel: i18n._(t`Электронная почта`),
      contactPhoneLabel: i18n._(t`Номер телефона`),
      realtyHelpLabel: i18n._(t`Помощь Satib Realty`),
    }),
    [i18n, i18n.locale],
  );

  const misc = useMemo(
    () => ({
      yesLabel: i18n._(t`Да`),
      noLabel: i18n._(t`Нет`),
      currencyCode: i18n._(t`сум`),
      negotiableLabel: i18n._(t`Договорная`),
      priceFromPrefix: i18n._(t`Цена от`),
      step2GenericErrorText: i18n._(t`Проверьте соединение и попробуйте ещё раз`),
      headerGoHomeAccessibilityLabel: i18n._(t`Перейти на главную`),
    }),
    [i18n, i18n.locale],
  );

  return {
    steps,
    toasts,
    moderationModal,
    adBlockedModal,
    reverseGeocodeLimitModal,
    publishProgressModal,
    resumeDraftDialog,
    step0,
    step1,
    step2,
    step3,
    step4,
    step5,
    step6,
    step7,
    misc,
  };
}

