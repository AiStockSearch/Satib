import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import type { VehicleKind } from '@/api/ads/vehicleAttributes.types';
import type { CategoryAttrDto } from '@/api/categories/categoriesApi';
import {
  applyVehicleSelectionPatch,
  omitVehicleCodesFromCategorySchema,
  resolveVehicleFieldKeysFromCategoryAttrs,
  type VehicleResolvedKeys,
} from '@/features/vehicle-attributes';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { isAdBlockedApiError } from '@/api/http/httpError';
import { uiLogInfo } from '@/core/logger';
import { APP_ROUTER } from '@/constants/ROUTER';
import type {
  ListingWizardAction,
  ListingWizardCategoryNode,
  ListingWizardState,
} from '@/features/listing-wizard';
import type { AppStackParamList } from '@/navigation/types';

import type { CreateListingWizardPickerSlotProps } from './useCreateListingWizardConnector';
import type { CreateListingViewProps, PublishProgressErrorSummaryVm } from '../CreateListing.types';
import type { PriceContactsWizardMode } from '../components/PriceContactsWizard/types';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import { useUserMeQuery } from '@/api/users';
import { pickPrimaryAvatarUrl } from '@/api/users/profileDisplay';

import { useListingWizardStep1 } from './useListingWizardStep1';
import { useListingWizardStepCtaVm } from './useListingWizardStepCtaVm';
import { useListingWizardMedia } from './useListingWizardMedia';
import {
  appendPublishLogEntry,
  pipelineEventToLogEntry,
  type PublishLogEntry,
  type PublishPipelineEvent,
} from '../domain/publish';
import { usePublishListing } from './usePublishListing';
import { useCreateListingFlowOptions } from '../flow/CreateListingFlowProvider';
import { useCreateListingCustomText } from './useCreateListingCustomText';
import { useCreateListingBackHandler } from './useCreateListingBackHandler';
import { useCreateListingNavigationHandlers } from './useCreateListingNavigationHandlers';
import { useCreateListingWizardGate } from './useCreateListingWizardGate';
import { useCreateListingCtaHandlers } from './useCreateListingCtaHandlers';
import { buildCreateListingStepProps } from './buildCreateListingStepProps';
import { createMediaPolicy } from '../domain/media';
import { normalizeCharacteristicsSchema } from '../domain/characteristicPresentation';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';

type NavigationLike = Pick<
  NativeStackScreenProps<AppStackParamList, 'CreateListing'>['navigation'],
  'goBack' | 'navigate'
>;

export function resolveStep5ModeFromDraft(params: {
  currentMode: PriceContactsWizardMode;
  exchangePossible: boolean;
  negotiable: boolean;
  priceAmount: string;
}): PriceContactsWizardMode {
  const { currentMode, exchangePossible, negotiable, priceAmount } = params;
  const hasPriceAmount = String(priceAmount ?? '').trim().length > 0;

  if (exchangePossible) return 'exchange';
  if (currentMode === 'exchange') return 'price';
  if (negotiable && currentMode !== 'price') return 'price';
  if (hasPriceAmount && currentMode === 'free') return 'price';

  return currentMode;
}

function dispatchVehicleTrio(
  dispatch: React.Dispatch<ListingWizardAction>,
  keys: VehicleResolvedKeys,
  patch: Record<string, unknown>,
) {
  for (const k of [keys.yearKey, keys.makeKey, keys.modelKey]) {
    dispatch({ type: 'DRAFT_SET_CHARACTERISTIC', key: k, value: patch[k] as never });
  }
}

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
  vehicleKind,
  setVehicleKind,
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
  vehicleKind: VehicleKind | null;
  setVehicleKind: React.Dispatch<React.SetStateAction<VehicleKind | null>>;
}): {
  categoryPickerSlotProps: CreateListingWizardPickerSlotProps;
  viewProps: CreateListingViewProps;
} {
  const settings = useSatibRuntimeSettings();
  const isPreviewStep = state.stepIndex === 7;
  const meQuery = useUserMeQuery({
    enabled: isPreviewStep,
  });
  const flowOpts = useCreateListingFlowOptions();
  const copy = useCreateListingCustomText();
  const profileSellerName = String(meQuery.data?.name ?? '').trim() || undefined;
  const profileSellerAvatarUri = pickPrimaryAvatarUrl(meQuery.data);
  const profileSellerRatingText =
    meQuery.data?.averageRating != null && String(meQuery.data.averageRating).trim().length > 0
      ? String(meQuery.data.averageRating).trim()
      : undefined;
  const profileSellerReviewsText =
    typeof meQuery.data?.totalReviews === 'number' && Number.isFinite(meQuery.data.totalReviews)
      ? String(Math.max(0, Math.trunc(meQuery.data.totalReviews)))
      : undefined;

  const [step5Mode, setStep5Mode] = useState<PriceContactsWizardMode>(() =>
    state.draft.options.exchangePossible ? 'exchange' : 'price'
  );

  useEffect(() => {
    const nextMode = resolveStep5ModeFromDraft({
      currentMode: step5Mode,
      exchangePossible: state.draft.options.exchangePossible,
      negotiable: state.draft.options.negotiable,
      priceAmount: state.draft.priceAmount,
    });
    if (nextMode !== step5Mode) {
      setStep5Mode(nextMode);
    }
  }, [
    state.draft.options.exchangePossible,
    state.draft.options.negotiable,
    state.draft.priceAmount,
    step5Mode,
  ]);

  const onGeolocationFailed = useCallback(() => {
    showBriefHintToast(copy.toasts.geolocationFailed);
  }, [copy.toasts.geolocationFailed]);

  const [reverseGeocodeLimitModalVisible, setReverseGeocodeLimitModalVisible] = useState(false);

  const step1Vm = useListingWizardStep1(state.draft.location, dispatch, {
    onGeolocationFailed,
    onReverseGeocodeCoordinateFallback: () => {
      setReverseGeocodeLimitModalVisible(true);
    },
    coordinateFallbackSearchQuery: copy.step1?.searchPlaceholder ?? '',
  });

  const mediaPolicy = useMemo(
    () =>
      createMediaPolicy({
        categoryId: state.draft.categoryId,
        categoryPathIds: state.draft.categoryPath.map((segment) => segment.id),
        categoryPathTitles: state.draft.categoryPath.map((segment) => segment.title),
      }),
    [state.draft.categoryId, state.draft.categoryPath]
  );

  const mediaVm = useListingWizardMedia({ draft: state.draft, dispatch, mediaPolicy });

  const [publishModal, setPublishModal] = useState<{
    phase: 'closed' | 'confirm' | 'publishRun';
    log: PublishLogEntry[];
  }>({ phase: 'closed', log: [] });

  const handlePublishEvent = useCallback((e: PublishPipelineEvent) => {
    setPublishModal((prev) => {
      const partial = pipelineEventToLogEntry(e);
      const nextLog = appendPublishLogEntry(prev.log, partial);
      return { ...prev, log: nextLog };
    });
  }, []);

  const publishVm = usePublishListing({
    onPublishEvent: handlePublishEvent,
  });

  const [moderationModalVisible, setModerationModalVisible] = useState(false);
  const [adBlockedModalVisible, setAdBlockedModalVisible] = useState(false);
  const prevPublishStatusRef = useRef(publishVm.state.status);
  const isUpdateIntent =
    (flowOpts.flowMode === 'edit' || flowOpts.flowMode === 'republish') && !!flowOpts.sourceAdId;
  const handlePublishSuccessByFlowMode = useCallback(() => {
    if (!isUpdateIntent) {
      dispatch({ type: 'WIZARD_RESET', market: settings.market });
      publishVm.reset();
      navigation.navigate(APP_ROUTER.PaidServicesFlow, {
        screen: PAID_SERVICES_FLOW_ROUTER.Promotion,
        params: {
          source: 'hub',
        },
      });
      return;
    }

    setModerationModalVisible(true);
  }, [dispatch, isUpdateIntent, navigation, publishVm, settings.market]);

  useEffect(() => {
    const prev = prevPublishStatusRef.current;
    const next = publishVm.state.status;
    prevPublishStatusRef.current = next;

    // Открываем модалку ровно один раз на переходе в success,
    // чтобы избежать циклов "open -> close -> open" при нестабильных onClose событиях в bottomSheet.
    if (prev !== 'success' && next === 'success') {
      setPublishModal((pm) => (pm.phase === 'publishRun' ? { phase: 'closed', log: [] } : pm));
      handlePublishSuccessByFlowMode();
    }

    if (prev !== 'failed' && next === 'failed') {
      const msg = publishVm.state.errorMessage ?? '';
      if (isAdBlockedApiError(publishVm.state.persistHttpStatus, msg)) {
        setAdBlockedModalVisible(true);
      }
    }
  }, [
    handlePublishSuccessByFlowMode,
    publishVm.state.errorMessage,
    publishVm.state.persistHttpStatus,
    publishVm.state.status,
  ]);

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
    minPhotos: 0,
  });

  const isReadyToPreviewOrPublish = gate.previewDecision.allowed;

  const patchPublishCta: 'none' | 'republish' | 'edit' = !isUpdateIntent
    ? 'none'
    : flowOpts.flowMode === 'republish'
      ? 'republish'
      : 'edit';

  const ctaVm = useListingWizardStepCtaVm(
    state.stepIndex,
    isStep0Valid,
    isStep1Valid,
    isStep4Valid,
    isStep5Valid,
    isStep6Valid,
    isReadyToPreviewOrPublish,
    patchPublishCta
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
    [copy.toasts.needCategory, copy.toasts.needFullCategoryPath]
  );

  const { onPressHeaderBack, onCloseModerationModal, onPressHeaderHome } = useCreateListingNavigationHandlers({
    stepIndex: state.stepIndex,
    goBack: navigation.goBack,
    navigate: navigation.navigate,
    onWizardBack: () => dispatch({ type: 'WIZARD_BACK' }),
    onWizardReset: () => dispatch({ type: 'WIZARD_RESET', market: settings.market }),
    onPublishReset: publishVm.reset,
    setModerationModalVisible,
  });

  const onCloseAdBlockedModal = useCallback(() => {
    setAdBlockedModalVisible(false);
    publishVm.reset();
    navigation.goBack();
  }, [navigation.goBack, publishVm.reset]);

  const onCloseReverseGeocodeLimitModal = useCallback(() => {
    setReverseGeocodeLimitModalVisible(false);
  }, []);

  const requestPublish = useCallback(() => {
    uiLogInfo('listingWizard.publish.modal.open', { flowMode: flowOpts.flowMode });
    setPublishModal({ phase: 'confirm', log: [] });
  }, [flowOpts.flowMode]);

  const onConfirmPublish = useCallback(() => {
    uiLogInfo('listingWizard.publish.modal.confirmed', { flowMode: flowOpts.flowMode });
    setPublishModal({ phase: 'publishRun', log: [] });
    queueMicrotask(() => {
      void publishVm.publish();
    });
  }, [flowOpts.flowMode, publishVm.publish]);

  const onDismissPublishModal = useCallback(() => {
    setPublishModal({ phase: 'closed', log: [] });
    if (publishVm.state.status === 'failed') {
      publishVm.reset();
    }
  }, [publishVm.reset, publishVm.state.status]);

  const { onPressPrimaryCta, onPressSecondaryCta, onPressPreviewCta } = useCreateListingCtaHandlers(
    {
      stepIndex: state.stepIndex,
      dispatch,
      requestPublish,
      nextDecision: gate.nextDecision,
      previewDecision: gate.previewDecision,
      toasts: copy.toasts,
    }
  );

  const normalizedCategorySchema = useMemo(
    () => normalizeCharacteristicsSchema((schemaQuery.data?.schema as CategoryAttrDto[] | null) ?? null),
    [schemaQuery.data?.schema],
  );

  const listingVehicleKeys = useMemo(
    () => resolveVehicleFieldKeysFromCategoryAttrs(normalizedCategorySchema),
    [normalizedCategorySchema],
  );

  const schemaForStep2 = useMemo(
    () =>
      listingVehicleKeys
        ? omitVehicleCodesFromCategorySchema(normalizedCategorySchema, listingVehicleKeys)
        : normalizedCategorySchema,
    [listingVehicleKeys, normalizedCategorySchema],
  );

  const onVehicleKindSelect = useCallback(
    (k: VehicleKind) => {
      setVehicleKind(k);
      if (!listingVehicleKeys) return;
      const patch = applyVehicleSelectionPatch({
        keys: listingVehicleKeys,
        attrs: state.draft.characteristics as Record<string, unknown>,
        action: { type: 'setKind' },
      });
      dispatchVehicleTrio(dispatch, listingVehicleKeys, patch);
    },
    [dispatch, listingVehicleKeys, setVehicleKind, state.draft.characteristics],
  );

  const onVehicleYearSelect = useCallback(
    (value: string) => {
      if (!listingVehicleKeys) return;
      const patch = applyVehicleSelectionPatch({
        keys: listingVehicleKeys,
        attrs: state.draft.characteristics as Record<string, unknown>,
        action: { type: 'setYear', value },
      });
      dispatchVehicleTrio(dispatch, listingVehicleKeys, patch);
    },
    [dispatch, listingVehicleKeys, state.draft.characteristics],
  );

  const onVehicleMakeSelect = useCallback(
    (value: string) => {
      if (!listingVehicleKeys) return;
      const patch = applyVehicleSelectionPatch({
        keys: listingVehicleKeys,
        attrs: state.draft.characteristics as Record<string, unknown>,
        action: { type: 'setMake', value },
      });
      dispatchVehicleTrio(dispatch, listingVehicleKeys, patch);
    },
    [dispatch, listingVehicleKeys, state.draft.characteristics],
  );

  const onVehicleModelSelect = useCallback(
    (value: string) => {
      if (!listingVehicleKeys) return;
      const patch = applyVehicleSelectionPatch({
        keys: listingVehicleKeys,
        attrs: state.draft.characteristics as Record<string, unknown>,
        action: { type: 'setModel', value },
      });
      dispatchVehicleTrio(dispatch, listingVehicleKeys, patch);
    },
    [dispatch, listingVehicleKeys, state.draft.characteristics],
  );

  const listingVehicleCascade = useMemo(() => {
    if (!listingVehicleKeys) return null;
    return {
      keys: listingVehicleKeys,
      kind: vehicleKind,
      onKindSelect: onVehicleKindSelect,
      onYearSelect: onVehicleYearSelect,
      onMakeSelect: onVehicleMakeSelect,
      onModelSelect: onVehicleModelSelect,
    };
  }, [
    listingVehicleKeys,
    onVehicleKindSelect,
    onVehicleMakeSelect,
    onVehicleModelSelect,
    onVehicleYearSelect,
    vehicleKind,
  ]);

  const stepProps = useMemo(
    () =>
      buildCreateListingStepProps({
        draft: state.draft,
        dispatch,
        copy,
        settingsLocale: settings.locale,
        profileSellerName,
        profileSellerAvatarUri: profileSellerAvatarUri ?? undefined,
        profileSellerRatingText,
        profileSellerReviewsText,
        categoryTreeRoot,
        treeQuery,
        schemaQuery,
        schema: schemaForStep2,
        step1Vm: {
          searchQuery: step1Vm.searchQuery,
          setSearchQuery: step1Vm.setSearchQuery,
          suggestions: step1Vm.suggestions,
          searchLoading: step1Vm.searchLoading,
          onSelectSuggestion: step1Vm.onSelectSuggestion,
          onMapPickCoordinate: step1Vm.onMapPickCoordinate,
          onMyLocationPress: step1Vm.onMyLocationPress,
          applyManualAddress: step1Vm.applyManualAddress,
          addressForm: step1Vm.addressForm,
          submitManualAddressToMap: step1Vm.submitManualAddressToMap,
          manualAddressMapSubmitLoading: step1Vm.manualAddressMapSubmitLoading,
          manualAddressMapSubmitErrorKey: step1Vm.manualAddressMapSubmitErrorKey,
          clearManualAddressMapSubmitError: step1Vm.clearManualAddressMapSubmitError,
        },
        mediaVm: {
          photoIds: mediaVm.photoIds,
          videoIds: mediaVm.videoIds,
          mediaById: mediaVm.mediaById,
          mediaPolicy,
          onAddPhotos: mediaVm.onAddPhotos,
          onRemovePhotoAt: mediaVm.onRemovePhotoAt,
          onReorderPhotos: mediaVm.onReorderPhotos,
          onAddVideo: mediaVm.onAddVideo,
          onRemoveVideoAt: mediaVm.onRemoveVideoAt,
        },
        step5Mode,
        setStep5Mode,
        step6Handlers: {},
        listingVehicleCascade,
      }),
    [
      categoryTreeRoot,
      dispatch,
      listingVehicleCascade,
      profileSellerName,
      profileSellerAvatarUri,
      profileSellerRatingText,
      profileSellerReviewsText,
      schemaForStep2,
      settings.locale,
      schemaQuery.data?.schema,
      schemaQuery.isError,
      schemaQuery.isLoading,
      state.draft,
      copy,
      step1Vm.addressForm,
      step1Vm.applyManualAddress,
      step1Vm.clearManualAddressMapSubmitError,
      step1Vm.manualAddressMapSubmitErrorKey,
      step1Vm.manualAddressMapSubmitLoading,
      step1Vm.onMapPickCoordinate,
      step1Vm.onMyLocationPress,
      step1Vm.onSelectSuggestion,
      step1Vm.searchLoading,
      step1Vm.searchQuery,
      step1Vm.setSearchQuery,
      step1Vm.submitManualAddressToMap,
      step1Vm.suggestions,
      step5Mode,
      treeQuery,
      mediaPolicy,
      mediaVm,
      schemaQuery,
    ]
  );

  const publishProgressEntries = useMemo(
    () =>
      publishModal.log.map((entry) => ({
        id: entry.id,
        kind: entry.kind,
        line: copy.publishProgressModal.formatLogLine(entry),
      })),
    [copy.publishProgressModal, publishModal.log]
  );

  const publishProgressModalErrorSummary = useMemo<PublishProgressErrorSummaryVm>(() => {
    if (publishModal.phase !== 'publishRun' || publishVm.state.status !== 'failed') {
      return null;
    }

    const sourceLabel =
      publishVm.state.failureSource === 'server'
        ? copy.publishProgressModal.errorSourceServer
        : publishVm.state.failureSource === 'network'
          ? copy.publishProgressModal.errorSourceNetwork
          : copy.publishProgressModal.errorSourceValidation;

    const stageByMessageKey = (messageKey: string): string | null => {
      if (
        messageKey.includes('media_') ||
        messageKey === 'listing.publishLog.upload_skipped_no_uploader'
      ) {
        return copy.publishProgressModal.stageLabelMedia;
      }

      if (
        messageKey.includes('persist_') ||
        messageKey === 'listing.publishLog.publish_full_retry_started'
      ) {
        return copy.publishProgressModal.stageLabelPersist;
      }

      return null;
    };

    const lastErrorEntry = [...publishModal.log].reverse().find((entry) => entry.kind === 'error');
    const stageFromLog = lastErrorEntry?.messageKey
      ? stageByMessageKey(lastErrorEntry.messageKey)
      : null;

    let stageLabel = stageFromLog;
    if (!stageLabel) {
      if (publishVm.state.failureSource === 'server') {
        stageLabel = copy.publishProgressModal.stageLabelPersist;
      } else if (publishVm.state.failureSource === 'network') {
        stageLabel = copy.publishProgressModal.stageLabelMedia;
      } else {
        stageLabel = copy.publishProgressModal.stageLabelValidation;
      }
    }

    return {
      stageLabel,
      message: publishVm.state.errorMessage ?? '',
      httpLine:
        publishVm.state.persistHttpStatus != null
          ? copy.publishProgressModal.formatHttpLine(publishVm.state.persistHttpStatus)
          : null,
      intentLabel: isUpdateIntent
        ? copy.publishProgressModal.intentUpdateLabel
        : copy.publishProgressModal.intentCreateLabel,
      sourceLabel,
    };
  }, [
    copy.publishProgressModal,
    flowOpts.flowMode,
    flowOpts.sourceAdId,
    publishModal.log,
    publishModal.phase,
    publishVm.state.errorMessage,
    publishVm.state.failureSource,
    publishVm.state.persistHttpStatus,
    publishVm.state.status,
  ]);

  const publishProgressModalShowRunFooter =
    publishModal.phase === 'publishRun' &&
    !(publishVm.isLocked || publishVm.state.status === 'uploading');
  const publishProgressModalRetryEnabled = publishVm.state.status === 'failed';

  const onPublishProgressModalRetry = useCallback(() => {
    if (publishVm.state.status !== 'failed') return;
    if (publishVm.canRetryFailedMedia) {
      void publishVm.retryFailed();
      return;
    }
    handlePublishEvent({ type: 'publish_full_retry_started' });
    queueMicrotask(() => {
      void publishVm.publish();
    });
  }, [handlePublishEvent, publishVm]);

  const ctaPrimaryDisabled =
    ctaVm.primaryDisabled ||
    publishModal.phase === 'confirm' ||
    publishModal.phase === 'publishRun' ||
    publishVm.isLocked ||
    publishVm.state.status === 'uploading';

  const publishProgressModalPublishRunDismissDisabled =
    publishModal.phase === 'publishRun' &&
    (publishVm.isLocked || publishVm.state.status === 'uploading');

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
    ctaPrimaryDisabled,
    onPressHeaderBack,
    onPressHeaderHome,
    headerHomeAccessibilityLabel: copy.misc.headerGoHomeAccessibilityLabel,
    onPressPrimaryCta,
    onPressSecondaryCta,
    onPressPreviewCta,
    moderationModalVisible,
    moderationModalTitle: copy.moderationModal.title,
    moderationModalDescription: copy.moderationModal.description,
    moderationModalButtonLabel: copy.moderationModal.buttonLabel,
    onCloseModerationModal,
    adBlockedModalVisible,
    adBlockedModalTitle: copy.adBlockedModal.title,
    adBlockedModalDescription:
      publishVm.state.errorMessage?.trim() || copy.adBlockedModal.fallbackDescription,
    adBlockedModalButtonLabel: copy.adBlockedModal.buttonLabel,
    onCloseAdBlockedModal,
    reverseGeocodeLimitModalVisible,
    reverseGeocodeLimitModalTitle: copy.reverseGeocodeLimitModal.title,
    reverseGeocodeLimitModalDescription: copy.reverseGeocodeLimitModal.description,
    reverseGeocodeLimitModalButtonLabel: copy.reverseGeocodeLimitModal.buttonLabel,
    onCloseReverseGeocodeLimitModal,
    publishProgressModalVisible:
      publishModal.phase === 'confirm' || publishModal.phase === 'publishRun',
    publishProgressModalMode: publishModal.phase === 'publishRun' ? 'publishRun' : 'confirm',
    publishProgressModalConfirmTitle: copy.publishProgressModal.confirmTitle,
    publishProgressModalConfirmDescription: copy.publishProgressModal.confirmDescription,
    publishProgressModalYesLabel: copy.publishProgressModal.yesLabel,
    publishProgressModalNoLabel: copy.publishProgressModal.noLabel,
    publishProgressModalRunTitle: copy.publishProgressModal.runTitle,
    publishProgressModalEntries: publishProgressEntries,
    publishProgressModalErrorSummary,
    publishProgressModalShowRunFooter,
    publishProgressModalRetryEnabled,
    publishProgressModalCloseLabel: copy.publishProgressModal.closeRunLabel,
    publishProgressModalRetryLabel: copy.publishProgressModal.retryRunLabel,
    publishProgressModalPublishRunDismissDisabled,
    onPublishProgressModalConfirmYes: onConfirmPublish,
    onPublishProgressModalConfirmNo: onDismissPublishModal,
    onPublishProgressModalClose: onDismissPublishModal,
    onPublishProgressModalRetry,
    publishProgressModalTestIDPrefix: 'listing-wizard-publish-progress',
  };

  return { categoryPickerSlotProps, viewProps };
}
