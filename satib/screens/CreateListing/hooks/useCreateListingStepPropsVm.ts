import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import type {
  ListingWizardAction,
  ListingWizardCategoryNode,
  ListingWizardState,
} from '@/features/listing-wizard';
import type { AppStackParamList } from '@/navigation/types';

import type { CreateListingWizardPickerSlotProps } from './useCreateListingWizardConnector';
import type { CreateListingViewProps } from '../CreateListing.types';
import type { PriceContactsWizardMode } from '../components/PriceContactsWizard/types';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

import { digitsOnly, getPhoneCountry } from '@/utils/phone';

import { useListingWizardStep1 } from './useListingWizardStep1';
import { useListingWizardStepCtaVm } from './useListingWizardStepCtaVm';
import { useListingWizardMedia } from './useListingWizardMedia';
import { usePublishListing } from './usePublishListing';
import { useCreateListingFlowOptions } from '../flow/CreateListingFlowProvider';
import { useCreateListingCustomText } from './useCreateListingCustomText';
import { useCreateListingBackHandler } from './useCreateListingBackHandler';
import { useCreateListingNavigationHandlers } from './useCreateListingNavigationHandlers';
import { useCreateListingWizardGate } from './useCreateListingWizardGate';
import { useCreateListingCtaHandlers } from './useCreateListingCtaHandlers';
import { buildCreateListingStepProps } from './buildCreateListingStepProps';

type NavigationLike = Pick<
  NativeStackScreenProps<AppStackParamList, 'CreateListing'>['navigation'],
  'goBack' | 'navigate'
>;

export function useCreateListingStepPropsVm({
  navigation,
  state,
  dispatch,
  categoryTreeRoot,
  treeQuery,
  schemaQuery,
  isStep0Valid,
  isStep1Valid,
  isStep4Valid,
  isStep5Valid,
  isStep6Valid,
}: {
  navigation: NavigationLike;
  state: ListingWizardState;
  dispatch: React.Dispatch<ListingWizardAction>;
  categoryTreeRoot: ListingWizardCategoryNode | null;
  treeQuery: ReturnType<typeof import('../data').useListingWizardCategoriesTree>;
  schemaQuery: ReturnType<typeof import('../data').useListingWizardCategorySchema>;
  isStep0Valid: boolean;
  isStep1Valid: boolean;
  isStep4Valid: boolean;
  isStep5Valid: boolean;
  isStep6Valid: boolean;
}): { categoryPickerSlotProps: CreateListingWizardPickerSlotProps; viewProps: CreateListingViewProps } {
  const settings = useSatibRuntimeSettings();
  const flowOpts = useCreateListingFlowOptions();
  const copy = useCreateListingCustomText();

  const [step5Mode, setStep5Mode] = useState<PriceContactsWizardMode>(() =>
    state.draft.options.exchangePossible ? 'exchange' : 'price',
  );

  useEffect(() => {
    if (state.draft.options.exchangePossible && step5Mode !== 'exchange') {
      setStep5Mode('exchange');
    }
  }, [state.draft.options.exchangePossible, step5Mode]);

  const onGeolocationFailed = useCallback(() => {
    showBriefHintToast(copy.toasts.geolocationFailed);
  }, [copy.toasts.geolocationFailed]);

  const step1Vm = useListingWizardStep1(state.draft.location, dispatch, {
    onGeolocationFailed,
  });

  const mediaVm = useListingWizardMedia({ draft: state.draft, dispatch });
  const publishVm = usePublishListing();
  const [moderationModalVisible, setModerationModalVisible] = useState(false);

  useEffect(() => {
    if (publishVm.state.status === 'success') {
      setModerationModalVisible(true);
    }
  }, [publishVm.state.status]);

  const { categoryPickerOpenRef, pickerCloseSignal } = useCreateListingBackHandler({
    stepIndex: state.stepIndex,
    onGoBack: navigation.goBack,
    onWizardBack: () => dispatch({ type: 'WIZARD_BACK' }),
  });

  const headerTitle = copy.steps[state.stepIndex]?.title ?? '';

  const step2Gate = useMemo(() => {
    if (schemaQuery.isLoading) return { status: 'loading' as const };
    if (schemaQuery.isError) return { status: 'error' as const };
    return { status: 'ready' as const, schema: schemaQuery.data?.schema };
  }, [schemaQuery.data?.schema, schemaQuery.isError, schemaQuery.isLoading]);

  const gate = useCreateListingWizardGate({
    stepIndex: state.stepIndex,
    draft: state.draft,
    categoryTreeRoot,
    step2Gate,
    minPhotos: 3,
  });

  const isReadyToPreviewOrPublish = gate.previewDecision.allowed;

  const patchPublishCta: 'none' | 'republish' | 'edit' =
    !flowOpts.sourceAdId
      ? 'none'
      : flowOpts.flowMode === 'republish'
        ? 'republish'
        : flowOpts.flowMode === 'edit'
          ? 'edit'
          : 'none';

  const ctaVm = useListingWizardStepCtaVm(
    state.stepIndex,
    isStep0Valid,
    isStep1Valid,
    isStep4Valid,
    isStep5Valid,
    isStep6Valid,
    isReadyToPreviewOrPublish,
    patchPublishCta,
  );

  const step0Copy = copy.step0;

  const onOpenSlotBlocked = useCallback(
    (reason: 'need_category' | 'need_depth') => {
      if (reason === 'need_category') {
        showBriefHintToast(copy.toasts.needCategory);
        return;
      }
      showBriefHintToast(copy.toasts.needFullCategoryPath);
    },
    [copy.toasts.needCategory, copy.toasts.needFullCategoryPath],
  );

  const { onPressHeaderBack, onCloseModerationModal } = useCreateListingNavigationHandlers({
    stepIndex: state.stepIndex,
    goBack: navigation.goBack,
    navigate: navigation.navigate,
    onWizardBack: () => dispatch({ type: 'WIZARD_BACK' }),
    onWizardReset: () => dispatch({ type: 'WIZARD_RESET' }),
    onPublishReset: publishVm.reset,
    setModerationModalVisible,
  });

  const { onPressPrimaryCta, onPressSecondaryCta, onPressPreviewCta } = useCreateListingCtaHandlers({
    stepIndex: state.stepIndex,
    dispatch,
    publish: publishVm.publish,
    nextDecision: gate.nextDecision,
    previewDecision: gate.previewDecision,
    toasts: copy.toasts,
  });

  const step6Handlers = useMemo(
    () => ({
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
    }),
    [dispatch, state.draft.contacts.phone.countryId, state.draft.contacts.phone.nationalDigits],
  );

  const stepProps = useMemo(
    () =>
      buildCreateListingStepProps({
        draft: state.draft,
        dispatch,
        copy,
        settingsLocale: settings.locale,
        categoryTreeRoot,
        treeQuery,
        schemaQuery,
        schema: schemaQuery.data?.schema ?? null,
        step1Vm: {
          searchQuery: step1Vm.searchQuery,
          setSearchQuery: step1Vm.setSearchQuery,
          suggestions: step1Vm.suggestions,
          searchLoading: step1Vm.searchLoading,
          onSelectSuggestion: step1Vm.onSelectSuggestion,
          onMapPickCoordinate: step1Vm.onMapPickCoordinate,
          onMyLocationPress: step1Vm.onMyLocationPress,
        },
        mediaVm: {
          photoIds: mediaVm.photoIds,
          videoIds: mediaVm.videoIds,
          mediaById: mediaVm.mediaById,
          onAddPhotos: mediaVm.onAddPhotos,
          onRemovePhotoAt: mediaVm.onRemovePhotoAt,
          onReorderPhotos: mediaVm.onReorderPhotos,
          onAddVideo: mediaVm.onAddVideo,
          onRemoveVideoAt: mediaVm.onRemoveVideoAt,
        },
        step5Mode,
        setStep5Mode,
        step6Handlers,
      }),
    [
      categoryTreeRoot,
      dispatch,
      settings.locale,
      schemaQuery.data?.schema,
      schemaQuery.isError,
      schemaQuery.isLoading,
      state.draft,
      copy,
      step1Vm.onMapPickCoordinate,
      step1Vm.onMyLocationPress,
      step1Vm.onSelectSuggestion,
      step1Vm.searchLoading,
      step1Vm.searchQuery,
      step1Vm.setSearchQuery,
      step1Vm.suggestions,
      step5Mode,
      treeQuery,
      mediaVm,
      step6Handlers,
      schemaQuery,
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
    stepIndex: state.stepIndex,
    steps: copy.steps,
    stepProps,
    ctaVm,
    onPressHeaderBack,
    onPressPrimaryCta,
    onPressSecondaryCta,
    onPressPreviewCta,
    moderationModalVisible,
    moderationModalTitle: copy.moderationModal.title,
    moderationModalDescription: copy.moderationModal.description,
    moderationModalButtonLabel: copy.moderationModal.buttonLabel,
    onCloseModerationModal,
  };

  return { categoryPickerSlotProps, viewProps };
}

