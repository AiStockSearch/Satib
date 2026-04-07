import { useFocusEffect } from '@react-navigation/native';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, FlatList, type ViewToken, useWindowDimensions } from 'react-native';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import {
  isListingWizardStep0Valid,
  isListingWizardStep1Valid,
  isListingWizardStep4Valid,
  isListingWizardStep5Valid,
  isListingWizardStep6Valid,
  listingWizardCanGoToStep,
  LISTING_WIZARD_DESCRIPTION_MAX_LEN,
  LISTING_WIZARD_DESCRIPTION_MIN_LEN,
  LISTING_WIZARD_TITLE_MAX_LEN,
  LISTING_WIZARD_TITLE_MIN_LEN,
  mapCategoryTreeDtoToWizardNode,
  useListingWizard,
  type ListingWizardStepIndex,
} from '@/features/listing-wizard';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

import type { ListingWizardCategoryPickersProviderProps } from '@/components/Organisms/ListingWizardCategoryPickers';
import type { CreateListingViewProps, ListingWizardStepVm } from '../CreateListing.types';
import { useListingWizardCategoriesTree, useListingWizardCategorySchema } from '../data';
import type { PriceContactsWizardMode } from '../components/PriceContactsWizard/types';

import { digitsOnly, getPhoneCountry } from '@/utils/phone';
import { useUserMeQuery } from '@/api/users';

import { useListingWizardStep1 } from './useListingWizardStep1';
import { useListingWizardStepCtaVm } from './useListingWizardStepCtaVm';
import { useListingWizardMedia } from './useListingWizardMedia';
import { usePublishListing } from './usePublishListing';

type Props = { navigation: { goBack: () => void } };

export type CreateListingWizardPickerSlotProps = Omit<ListingWizardCategoryPickersProviderProps, 'children'>;

export type UseCreateListingWizardConnectorResult = {
  categoryPickerSlotProps: CreateListingWizardPickerSlotProps;
  viewProps: CreateListingViewProps;
};

export function useCreateListingWizardConnector({ navigation }: Props): UseCreateListingWizardConnectorResult {
  const { i18n } = useLingui();
  const { width: pageWidth } = useWindowDimensions();
  const { state, dispatch } = useListingWizard();
  const flatListRef = useRef<FlatList<ListingWizardStepIndex>>(null);
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  const dispatchRef = useRef(dispatch);
  dispatchRef.current = dispatch;
  const stateRef = useRef(state);
  stateRef.current = state;

  const settings = useSatibRuntimeSettings();
  const treeQuery = useListingWizardCategoriesTree(settings);

  const categoryTreeRoot = useMemo(
    () => (treeQuery.data?.root ? mapCategoryTreeDtoToWizardNode(treeQuery.data.root) : null),
    [treeQuery.data?.root],
  );
  const categoryTreeRootRef = useRef(categoryTreeRoot);
  categoryTreeRootRef.current = categoryTreeRoot;

  const schemaQuery = useListingWizardCategorySchema({ categoryId: state.draft.categoryId, locale: settings.locale });

  const isStep0Valid = useMemo(
    () => isListingWizardStep0Valid(state.draft, categoryTreeRoot),
    [state.draft, categoryTreeRoot],
  );

  const isStep1Valid = useMemo(() => isListingWizardStep1Valid(state.draft.location), [state.draft.location]);

  const isStep4Valid = useMemo(() => isListingWizardStep4Valid(state.draft.description), [state.draft.description]);

  const isStep5Valid = useMemo(
    () =>
      isListingWizardStep5Valid({
        priceAmount: state.draft.priceAmount,
        options: state.draft.options,
        contactPhone: state.draft.contactPhone,
      }),
    [state.draft.contactPhone, state.draft.options, state.draft.priceAmount],
  );

  const isStep6Valid = useMemo(() => isListingWizardStep6Valid(state.draft.contacts), [state.draft.contacts]);

  const meQuery = useUserMeQuery({ enabled: true });

  const didPrefillContactsFromMeRef = useRef(false);
  useEffect(() => {
    if (didPrefillContactsFromMeRef.current) return;

    // Предзаполняем только когда пользователь ещё ничего не вводил.
    const draftContacts = state.draft.contacts;
    const hasAnyValue =
      draftContacts.name.trim().length > 0 ||
      draftContacts.email.trim().length > 0 ||
      digitsOnly(draftContacts.phone.nationalDigits).length > 0;
    if (hasAnyValue) {
      didPrefillContactsFromMeRef.current = true;
      return;
    }

    const me = meQuery.data;
    if (!me) return;

    const rawPhone = String(me.phone ?? '');
    const phoneDigitsAll = digitsOnly(rawPhone);

    let phoneCountryId: 'uz' | 'ru' | 'kz' = 'uz';
    if (rawPhone.startsWith('+998') || phoneDigitsAll.startsWith('998')) phoneCountryId = 'uz';
    else if (rawPhone.startsWith('+7') || phoneDigitsAll.startsWith('7')) phoneCountryId = 'ru';

    const country = getPhoneCountry(phoneCountryId);
    const nationalDigits =
      phoneCountryId === 'uz' && phoneDigitsAll.startsWith('998')
        ? phoneDigitsAll.slice(3, 3 + country.nationalNumberLength)
        : phoneDigitsAll.startsWith('7')
          ? phoneDigitsAll.slice(1, 1 + country.nationalNumberLength)
          : phoneDigitsAll.slice(0, country.nationalNumberLength);

    dispatch({
      type: 'WIZARD_HYDRATE',
      payload: {
        contacts: {
          type: draftContacts.type,
          name: (me.name ?? '').trim(),
          email: (me.email ?? '').trim(),
          realtyHelpEnabled: draftContacts.realtyHelpEnabled,
          phone: {
            countryId: phoneCountryId,
            nationalDigits,
          },
        },
      },
    });
    didPrefillContactsFromMeRef.current = true;
  }, [dispatch, meQuery.data, state.draft.contacts]);

  const [step5Mode, setStep5Mode] = useState<PriceContactsWizardMode>(() =>
    state.draft.options.exchangePossible ? 'exchange' : 'price',
  );

  useEffect(() => {
    if (state.draft.options.exchangePossible && step5Mode !== 'exchange') {
      setStep5Mode('exchange');
    }
  }, [state.draft.options.exchangePossible, step5Mode]);

  const onGeolocationFailed = useCallback(() => {
    showBriefHintToast(i18n._(t`Не удалось определить местоположение`));
  }, [i18n]);

  const step1Vm = useListingWizardStep1(state.draft.location, dispatch, {
    onGeolocationFailed,
  });

  const mediaVm = useListingWizardMedia({ draft: state.draft, dispatch });
  const publishVm = usePublishListing();

  const categoryPickerOpenRef = useRef(false);
  const [pickerCloseSignal, setPickerCloseSignal] = useState(0);
  const bumpPickerClose = useCallback(() => setPickerCloseSignal((s) => s + 1), []);

  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs]),
  );

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (state.stepIndex === 0 && categoryPickerOpenRef.current) {
        bumpPickerClose();
        return true;
      }
      if (state.stepIndex > 0) {
        dispatch({ type: 'WIZARD_BACK' });
        return true;
      }
      navigation.goBack();
      return true;
    });
    return () => sub.remove();
  }, [bumpPickerClose, dispatch, navigation, state.stepIndex]);

  useEffect(() => {
    if (pageWidth <= 0) return;
    const id = requestAnimationFrame(() => {
      try {
        flatListRef.current?.scrollToIndex({ index: state.stepIndex, animated: true });
      } catch {
        // layout not ready
      }
    });
    return () => cancelAnimationFrame(id);
  }, [pageWidth, state.stepIndex]);

  const steps = useMemo<ListingWizardStepVm[]>(
    () => [
      { index: 0, title: i18n._(t`Выбор категории`), testID: 'listing-wizard-step-0' },
      { index: 1, title: i18n._(t`Адрес на карте`), testID: 'listing-wizard-step-1' },
      { index: 2, title: i18n._(t`Характеристики`), testID: 'listing-wizard-step-2' },
      { index: 3, title: i18n._(t`Фото`), testID: 'listing-wizard-step-3' },
      { index: 4, title: i18n._(t`Описание`), testID: 'listing-wizard-step-4' },
      { index: 5, title: i18n._(t`Цена и контакты`), testID: 'listing-wizard-step-5' },
      { index: 6, title: i18n._(t`Контакты`), testID: 'listing-wizard-step-6' },
      { index: 7, title: i18n._(t`Превью`), testID: 'listing-wizard-step-7' },
    ],
    [i18n],
  );

  const headerTitle = steps[state.stepIndex]?.title ?? '';

  const step2Gate = useMemo(() => {
    if (schemaQuery.isLoading) return { status: 'loading' as const };
    if (schemaQuery.isError) return { status: 'error' as const };
    return { status: 'ready' as const, schema: schemaQuery.data?.schema };
  }, [schemaQuery.data?.schema, schemaQuery.isError, schemaQuery.isLoading]);

  const previewDecision = useMemo(
    () =>
      listingWizardCanGoToStep({
        fromIndex: state.stepIndex,
        toIndex: 7,
        draft: state.draft,
        categoryTreeRoot,
        step2: step2Gate,
        minPhotos: 3,
      }),
    [categoryTreeRoot, state.draft, state.stepIndex, step2Gate],
  );

  const isReadyToPreviewOrPublish = previewDecision.allowed;

  const ctaVm = useListingWizardStepCtaVm(
    state.stepIndex,
    isStep0Valid,
    isStep1Valid,
    isStep4Valid,
    isStep5Valid,
    isStep6Valid,
    isReadyToPreviewOrPublish,
  );

  const step1Copy = useMemo(
    () => ({
      searchPlaceholder: i18n._(t`Адрес или место`),
      searchAccessibilityLabel: i18n._(t`Поиск адреса`),
      markerHint: i18n._(t`Выбранная точка на карте`),
      myLocationHint: i18n._(t`Моё местоположение`),
    }),
    [i18n],
  );

  const step0Copy = useMemo(
    () => ({
      titleLabel: i18n._(t`Название объявления`),
      titlePlaceholder: i18n._(t`Укажите название. Это заголовок вашего объявления.`),
      titleMinLengthHint: i18n._(t`Минимум 16 символов`),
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
    [i18n],
  );

  const step2Copy = useMemo(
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
      inputSubmitLabel: i18n._(t`Применить`),
      inputCancelLabel: i18n._(t`Отмена`),
    }),
    [i18n],
  );

  const onOpenSlotBlocked = useCallback(
    (reason: 'need_category' | 'need_depth') => {
      if (reason === 'need_category') {
        showBriefHintToast(i18n._(t`Сначала выберите категорию`));
        return;
      }
      showBriefHintToast(i18n._(t`Сначала выберите полный путь категории`));
    },
    [i18n],
  );

  const onPressHeaderBack = useCallback(() => {
    if (state.stepIndex > 0) {
      dispatch({ type: 'WIZARD_BACK' });
    } else {
      navigation.goBack();
    }
  }, [dispatch, navigation, state.stepIndex]);

  const onPressPrimaryCta = useCallback(() => {
    if (state.stepIndex >= 6) {
      if (!previewDecision.allowed) {
        const targetIndex = previewDecision.blockedStep;
        requestAnimationFrame(() => {
          try {
            flatListRef.current?.scrollToIndex({ index: targetIndex, animated: true });
          } catch {
            // ignore
          }
        });
        dispatch({ type: 'WIZARD_GO_STEP', index: targetIndex });

        if (previewDecision.reason === 'step0_invalid') showBriefHintToast(i18n._(t`Заполните название и выберите категорию`));
        else if (previewDecision.reason === 'step1_invalid') showBriefHintToast(i18n._(t`Укажите адрес на карте`));
        else if (previewDecision.reason === 'step2_loading') showBriefHintToast(i18n._(t`Подождите, пока загрузятся характеристики`));
        else if (previewDecision.reason === 'step2_error') showBriefHintToast(i18n._(t`Не удалось загрузить характеристики`));
        else if (previewDecision.reason === 'step2_invalid') showBriefHintToast(i18n._(t`Заполните обязательные характеристики`));
        else if (previewDecision.reason === 'step3_invalid') showBriefHintToast(i18n._(t`Добавьте минимум 3 фото`));
        else if (previewDecision.reason === 'step4_invalid') showBriefHintToast(i18n._(t`Введите не менее 40 символов`));
        else if (previewDecision.reason === 'step5_invalid') showBriefHintToast(i18n._(t`Заполните цену`));
        else if (previewDecision.reason === 'step6_invalid') showBriefHintToast(i18n._(t`Заполните контактные данные`));
        return;
      }

      void publishVm.publish();
      return;
    }

    const decision = listingWizardCanGoToStep({
      fromIndex: state.stepIndex,
      toIndex: (state.stepIndex + 1) as ListingWizardStepIndex,
      draft: state.draft,
      categoryTreeRoot,
      step2: step2Gate,
      minPhotos: 3,
    });

    if (!decision.allowed) {
      if (decision.reason === 'step0_invalid') {
        showBriefHintToast(i18n._(t`Заполните название и выберите категорию`));
        return;
      }
      if (decision.reason === 'step1_invalid') {
        showBriefHintToast(i18n._(t`Укажите адрес на карте`));
        return;
      }
      if (decision.reason === 'step2_loading') {
        showBriefHintToast(i18n._(t`Подождите, пока загрузятся характеристики`));
        return;
      }
      if (decision.reason === 'step2_error') {
        showBriefHintToast(i18n._(t`Не удалось загрузить характеристики`));
        return;
      }
      if (decision.reason === 'step2_invalid') {
        showBriefHintToast(i18n._(t`Заполните обязательные характеристики`));
        return;
      }
      if (decision.reason === 'step3_invalid') {
        showBriefHintToast(i18n._(t`Добавьте минимум 3 фото`));
        return;
      }
      if (decision.reason === 'step4_invalid') {
        showBriefHintToast(i18n._(t`Введите не менее 40 символов`));
      }
      if (decision.reason === 'step6_invalid') showBriefHintToast(i18n._(t`Заполните контактные данные`));
      return;
    }

    dispatch({ type: 'WIZARD_NEXT' });
  }, [categoryTreeRoot, dispatch, i18n, previewDecision, publishVm, state.draft, state.stepIndex, step2Gate]);

  const onPressSecondaryCta = useCallback(() => {
    dispatch({ type: 'WIZARD_BACK' });
  }, [dispatch]);

  const onViewableItemsChanged = useCallback((info: { viewableItems: ViewToken[] }) => {
    const idx = info.viewableItems[0]?.index;
    if (idx == null) return;
    const currentStepIndex = stateRef.current.stepIndex;
    const draft = stateRef.current.draft;
    const root = categoryTreeRootRef.current;

    // Back navigation is always allowed.
    if (idx <= currentStepIndex) {
      dispatchRef.current({ type: 'WIZARD_GO_STEP', index: idx });
      return;
    }

    const decision = listingWizardCanGoToStep({
      fromIndex: currentStepIndex,
      toIndex: idx as ListingWizardStepIndex,
      draft,
      categoryTreeRoot: root,
      step2: step2Gate,
      minPhotos: 3,
    });

    if (!decision.allowed) {
      const targetIndex = decision.blockedStep;
      requestAnimationFrame(() => {
        try {
          flatListRef.current?.scrollToIndex({ index: targetIndex, animated: true });
        } catch {
          // ignore
        }
      });
      dispatchRef.current({ type: 'WIZARD_GO_STEP', index: targetIndex });
      return;
    }

    dispatchRef.current({ type: 'WIZARD_GO_STEP', index: idx });
  }, [step2Gate]);

  const step3Copy = useMemo(
    () => ({
      title: i18n._(t`Фотографии`),
      hint: i18n._(t`Первое фото будет на обложке объявления. Перетащите, чтобы изменить порядок`),
      photosPickLabel: i18n._(t`Выберите минимум 3 фото`),
      photosPickHint: i18n._(t`Минимальный размер 200×200, форматы .jpeg .jpg .heic .png, до 20 МБ`),
      videoPickLabel: i18n._(t`Добавьте видеообзор`),
      videoPickHint: i18n._(t`MP4 · до 67 сек · до 1080p · автооптимизация`),
      closeLabel: i18n._(t`Закрыть`),
      cameraLabel: i18n._(t`Камера`),
      galleryLabel: i18n._(t`Библиотека фотографий`),
      videoCameraLabel: i18n._(t`Камера`),
      videoGalleryLabel: i18n._(t`Галерея видео`),
      removeLabel: i18n._(t`Удалить`),
      compressingLabel: i18n._(t`Обработка…`),
    }),
    [i18n],
  );

  const onScrollToIndexFailed = useCallback(
    ({ index }: { index: number; averageItemLength: number }) => {
      setTimeout(() => {
        try {
          flatListRef.current?.scrollToIndex({ index, animated: false });
        } catch {
          // ignore
        }
      }, 120);
    },
    [],
  );

  const horizontalScrollEnabled = state.stepIndex > 0 || isStep0Valid;

  const step4Copy = useMemo(
    () => ({
      placeholder: i18n._(t`Опишите подробности вашего объявления`),
      minLengthHint: i18n._(t`Введите не менее 40 символов`),
      countText: (n: number) => `${Math.min(n, LISTING_WIZARD_DESCRIPTION_MAX_LEN)}/${LISTING_WIZARD_DESCRIPTION_MAX_LEN}`,
    }),
    [i18n],
  );

  const step5Copy = useMemo(
    () => ({
      priceTabLabel: i18n._(t`Цена`),
      freeTabLabel: i18n._(t`Бесплатно`),
      exchangeTabLabel: i18n._(t`Обмен`),
      priceLabel: i18n._(t`Цена за 1 шт`),
      pricePlaceholder: i18n._(t`0`),
      currencySuffix: i18n._(t`сум`),
      negotiableLabel: i18n._(t`Договорная`),
      contactPhoneLabel: i18n._(t`Телефон`),
      contactPhonePlaceholder: i18n._(t`+998…`),
    }),
    [i18n],
  );

  const step6Copy = useMemo(
    () => ({
      privateTabLabel: i18n._(t`Частное лицо`),
      businessTabLabel: i18n._(t`Бизнес`),
      nameLabel: i18n._(t`Контактное лицо`),
      namePlaceholder: i18n._(t`Введите имя`),
      emailLabel: i18n._(t`Электронная почта`),
      emailPlaceholder: i18n._(t`example@mail.com`),
      phoneLabel: i18n._(t`Номер телефона`),
      realtyHelpTitle: i18n._(t`Помощь Satib Realty`),
      realtyHelpDescription: i18n._(t`Заключая услугу помощи менеджеров вы даете согласие о уведомлении пользователей нашим сервисом`),
    }),
    [i18n],
  );

  const step7Copy = useMemo(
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
    [i18n],
  );

  const stepProps = useMemo(
    () => ({
      step0: {
        title: state.draft.title,
        onTitleChange: (title: string) => dispatch({ type: 'DRAFT_SET_TITLE', title }),
        categoryPath: state.draft.categoryPath,
        categoryTreeRoot,
        treeLoading: treeQuery.isLoading,
        treeError: treeQuery.isError,
        onTreeRetry: () => void treeQuery.refetch(),
        copy: step0Copy,
        titleMaxLen: LISTING_WIZARD_TITLE_MAX_LEN,
        titleMinLen: LISTING_WIZARD_TITLE_MIN_LEN,
      },
      step1: {
        searchQuery: step1Vm.searchQuery,
        onSearchQueryChange: step1Vm.setSearchQuery,
        suggestions: step1Vm.suggestions,
        searchLoading: step1Vm.searchLoading,
        onSelectSuggestion: step1Vm.onSelectSuggestion,
        markerLatitude: state.draft.location.latitude,
        markerLongitude: state.draft.location.longitude,
        onMapPickCoordinate: step1Vm.onMapPickCoordinate,
        onMyLocationPress: step1Vm.onMyLocationPress,
        copy: {
          searchPlaceholder: step1Copy.searchPlaceholder,
          searchAccessibilityLabel: step1Copy.searchAccessibilityLabel,
        },
        markerAccessibilityHint: step1Copy.markerHint,
        myLocationAccessibilityLabel: step1Copy.myLocationHint,
      },
      step2: {
        schema: schemaQuery.data?.schema ?? null,
        loading: schemaQuery.isLoading,
        errorText: schemaQuery.isError ? i18n._(t`Проверьте соединение и попробуйте ещё раз`) : null,
        characteristics: state.draft.characteristics,
        onChangeCharacteristic: (key: string, value: unknown) =>
          dispatch({ type: 'DRAFT_SET_CHARACTERISTIC', key, value: value as never }),
        onRetry: () => void schemaQuery.refetch(),
        copy: step2Copy,
      },
      step3: {
        photoIds: mediaVm.photoIds,
        videoIds: mediaVm.videoIds,
        mediaById: mediaVm.mediaById,
        onAddPhotos: mediaVm.onAddPhotos,
        onRemovePhotoAt: mediaVm.onRemovePhotoAt,
        onReorderPhotos: mediaVm.onReorderPhotos,
        onAddVideo: mediaVm.onAddVideo,
        onRemoveVideoAt: mediaVm.onRemoveVideoAt,
        copy: step3Copy,
      },
      step4: {
        description: state.draft.description,
        minLen: LISTING_WIZARD_DESCRIPTION_MIN_LEN,
        maxLen: LISTING_WIZARD_DESCRIPTION_MAX_LEN,
        onDescriptionChange: (v: string) => dispatch({ type: 'DRAFT_SET_DESCRIPTION', description: v }),
        copy: step4Copy,
      },
      step5: {
        mode: step5Mode,
        priceAmount: state.draft.priceAmount,
        negotiable: state.draft.options.negotiable,
        exchangePossible: state.draft.options.exchangePossible,
        contactPhone: state.draft.contactPhone,
        onChangeMode: (mode: PriceContactsWizardMode) => {
          setStep5Mode(mode);
          if (mode === 'free') {
            dispatch({ type: 'DRAFT_SET_OPTION', key: 'exchangePossible', value: false });
            dispatch({ type: 'DRAFT_SET_OPTION', key: 'negotiable', value: false });
            dispatch({ type: 'DRAFT_SET_PRICE_AMOUNT', priceAmount: '' });
            return;
          }
          if (mode === 'exchange') {
            dispatch({ type: 'DRAFT_SET_OPTION', key: 'exchangePossible', value: true });
            dispatch({ type: 'DRAFT_SET_OPTION', key: 'negotiable', value: false });
            dispatch({ type: 'DRAFT_SET_PRICE_AMOUNT', priceAmount: '' });
            return;
          }
          // mode === 'price'
          dispatch({ type: 'DRAFT_SET_OPTION', key: 'exchangePossible', value: false });
        },
        onChangePriceAmount: (v: string) => dispatch({ type: 'DRAFT_SET_PRICE_AMOUNT', priceAmount: v }),
        onToggleNegotiable: (next: boolean) => {
          dispatch({ type: 'DRAFT_SET_OPTION', key: 'negotiable', value: next });
          if (next) {
            dispatch({ type: 'DRAFT_SET_PRICE_AMOUNT', priceAmount: '' });
          }
        },
        onChangeContactPhone: (v: string) => dispatch({ type: 'DRAFT_SET_CONTACT_PHONE', contactPhone: v }),
        copy: step5Copy,
      },
      step6: {
        contactType: state.draft.contacts.type,
        name: state.draft.contacts.name,
        email: state.draft.contacts.email,
        phoneCountryId: state.draft.contacts.phone.countryId,
        phoneDigits: state.draft.contacts.phone.nationalDigits,
        realtyHelpEnabled: state.draft.contacts.realtyHelpEnabled,
        onChangeContactType: (next: 'private' | 'business') => dispatch({ type: 'DRAFT_SET_CONTACT_TYPE', contactType: next }),
        onChangeName: (v: string) => dispatch({ type: 'DRAFT_SET_CONTACT_NAME', name: v }),
        onChangeEmail: (v: string) => dispatch({ type: 'DRAFT_SET_CONTACT_EMAIL', email: v }),
        onChangePhoneDigits: (v: string) => {
          const country = getPhoneCountry(state.draft.contacts.phone.countryId);
          const next = digitsOnly(v).slice(0, country.nationalNumberLength);
          dispatch({ type: 'DRAFT_SET_CONTACT_PHONE_DIGITS', nationalDigits: next });
        },
        onChangePhoneCountryId: (next: 'uz' | 'ru' | 'kz') => {
          const country = getPhoneCountry(next);
          dispatch({ type: 'DRAFT_SET_CONTACT_PHONE_COUNTRY', countryId: next });
          dispatch({
            type: 'DRAFT_SET_CONTACT_PHONE_DIGITS',
            nationalDigits: digitsOnly(state.draft.contacts.phone.nationalDigits).slice(0, country.nationalNumberLength),
          });
        },
        onToggleRealtyHelp: (next: boolean) => dispatch({ type: 'DRAFT_SET_CONTACT_REALTY_HELP', enabled: next }),
        copy: step6Copy,
      },
      step7: {
        draft: state.draft,
        schema: schemaQuery.data?.schema ?? null,
        lang: i18n.locale ?? 'ru',
        yesLabel: i18n._(t`Да`),
        noLabel: i18n._(t`Нет`),
        currencyCode: i18n._(t`сум`),
        negotiableLabel: i18n._(t`Договорная`),
        copy: step7Copy,
        onGoToStep: (idx: number) => {
          const safeIdx = Math.max(0, Math.min(7, idx)) as ListingWizardStepIndex;
          requestAnimationFrame(() => {
            try {
              flatListRef.current?.scrollToIndex({ index: safeIdx, animated: true });
            } catch {
              // ignore
            }
          });
          dispatch({ type: 'WIZARD_GO_STEP', index: safeIdx });
        },
      },
    }),
    [
      categoryTreeRoot,
      dispatch,
      i18n,
      schemaQuery.data?.schema,
      schemaQuery.isError,
      schemaQuery.isLoading,
      state.draft,
      step0Copy,
      step1Copy.markerHint,
      step1Copy.myLocationHint,
      step1Copy.searchAccessibilityLabel,
      step1Copy.searchPlaceholder,
      step1Vm.onMapPickCoordinate,
      step1Vm.onMyLocationPress,
      step1Vm.onSelectSuggestion,
      step1Vm.searchLoading,
      step1Vm.searchQuery,
      step1Vm.setSearchQuery,
      step1Vm.suggestions,
      step2Copy,
      step3Copy,
      step4Copy,
      step5Copy,
      step6Copy,
      step7Copy,
      step5Mode,
      treeQuery,
      mediaVm,
      dispatch,
      flatListRef,
    ],
  );

  const categoryPickerSlotProps: CreateListingWizardPickerSlotProps = {
    categoryTreeRoot,
    treeLoading: treeQuery.isLoading,
    treeError: treeQuery.isError,
    categoryPath: state.draft.categoryPath,
    pickerCloseSignal,
    onPickerOpenChange: (open) => {
      categoryPickerOpenRef.current = open;
    },
    onSelectLeafPath: (path) => dispatch({ type: 'DRAFT_SET_CATEGORY_PATH', path }),
    onOpenSlotBlocked,
    modalSlot0Title: step0Copy.modalSlot0Title,
    modalSlot1Title: step0Copy.modalSlot1Title,
    modalSlot2Title: step0Copy.modalSlot2Title,
    closeLabel: step0Copy.closeLabel,
    searchPlaceholder: step0Copy.categoryModalSearchPlaceholder,
  };

  const viewProps: CreateListingViewProps = {
    headerTitle,
    pageWidth,
    stepIndex: state.stepIndex,
    flatListRef,
    steps,
    stepProps,
    horizontalScrollEnabled,
    ctaVm,
    onViewableItemsChanged,
    onScrollToIndexFailed,
    onPressHeaderBack,
    onPressPrimaryCta,
    onPressSecondaryCta,
    onPressPreviewCta: () => {
      if (state.stepIndex >= 7) {
        dispatch({ type: 'WIZARD_GO_STEP', index: 6 });
        return;
      }

      if (!previewDecision.allowed) {
        const targetIndex = previewDecision.blockedStep;
        requestAnimationFrame(() => {
          try {
            flatListRef.current?.scrollToIndex({ index: targetIndex, animated: true });
          } catch {
            // ignore
          }
        });
        dispatch({ type: 'WIZARD_GO_STEP', index: targetIndex });

        if (previewDecision.reason === 'step0_invalid') showBriefHintToast(i18n._(t`Заполните название и выберите категорию`));
        else if (previewDecision.reason === 'step1_invalid') showBriefHintToast(i18n._(t`Укажите адрес на карте`));
        else if (previewDecision.reason === 'step2_loading') showBriefHintToast(i18n._(t`Подождите, пока загрузятся характеристики`));
        else if (previewDecision.reason === 'step2_error') showBriefHintToast(i18n._(t`Не удалось загрузить характеристики`));
        else if (previewDecision.reason === 'step2_invalid') showBriefHintToast(i18n._(t`Заполните обязательные характеристики`));
        else if (previewDecision.reason === 'step3_invalid') showBriefHintToast(i18n._(t`Добавьте минимум 3 фото`));
        else if (previewDecision.reason === 'step4_invalid') showBriefHintToast(i18n._(t`Введите не менее 40 символов`));
        else if (previewDecision.reason === 'step5_invalid') showBriefHintToast(i18n._(t`Заполните цену`));
        else if (previewDecision.reason === 'step6_invalid') showBriefHintToast(i18n._(t`Заполните контактные данные`));
        return;
      }

      dispatch({ type: 'WIZARD_GO_STEP', index: 7 });
    },
  };

  return { categoryPickerSlotProps, viewProps };
}
