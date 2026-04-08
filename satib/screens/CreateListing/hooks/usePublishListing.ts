import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useCallback, useMemo, useRef } from 'react';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { uiLogInfo, uiLogWarn } from '@/core/logger';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import {
  type LocalMediaItem,
  type LocalMediaItemId,
  useListingWizard,
} from '@/features/listing-wizard';

import {
  buildUploadPlan,
  defaultListingAdMediaPorts,
  defaultListingAdPersistPorts,
  runListingAdMediaPhases,
  runListingAdPersistPhase,
  type RunListingAdMediaPhasesInput,
  type RunListingAdMediaPhasesResult,
  type RunListingAdPersistPhaseInput,
  type ListingAdPersistResult,
  type ListingAdMediaPorts,
} from '../domain';
import { ensureUploadableFileUriWithMeta, uploadMediaBatch } from '../data';
import { useCreateListingFlowOptions, useOptionalCreateListingPublish } from '../flow/CreateListingFlowProvider';

type UploadedMediaRef = {
  serverId: string;
  kind: 'photo' | 'video';
};

export type ListingAdPersistPhaseFn = (
  input: RunListingAdPersistPhaseInput,
) => Promise<ListingAdPersistResult>;

export type ListingAdMediaPhasesFn = (
  input: RunListingAdMediaPhasesInput,
) => Promise<RunListingAdMediaPhasesResult>;

export function usePublishListing(deps?: {
  uploadOne?: (item: LocalMediaItem) => Promise<UploadedMediaRef>;
  concurrency?: number;
  settings?: ReturnType<typeof useSatibRuntimeSettings>;
  /** Тесты: подмена domain-фазы без spy на ESM barrel. */
  runPersistPhase?: ListingAdPersistPhaseFn;
  runListingAdMediaPhases?: ListingAdMediaPhasesFn;
  listingAdMediaPorts?: ListingAdMediaPorts;
}) {
  const { i18n } = useLingui();
  const { state: wizardState } = useListingWizard();
  const settings = deps?.settings ?? useSatibRuntimeSettings();
  const publishCtx = useOptionalCreateListingPublish();
  const publishState = publishCtx?.state ?? {
    status: 'idle' as const,
    errorMessage: null,
    uploadedById: {},
    failedById: {},
  };
  const dispatch = publishCtx?.dispatch ?? (() => undefined);
  const inFlightRef = useRef(false);
  const flow = useCreateListingFlowOptions();
  const isPatchExistingAd =
    Boolean(flow.sourceAdId) && (flow.flowMode === 'republish' || flow.flowMode === 'edit');

  const items = useMemo(
    () => {
      const ids = [...wizardState.draft.photoIds, ...wizardState.draft.videoIds];
      return ids.map((id) => wizardState.draft.mediaById[id]).filter((x): x is LocalMediaItem => Boolean(x));
    },
    [wizardState.draft.mediaById, wizardState.draft.photoIds, wizardState.draft.videoIds],
  );

  const uploadOne = deps?.uploadOne;
  const concurrency = deps?.concurrency ?? 2;
  const runPersistPhase = deps?.runPersistPhase ?? runListingAdPersistPhase;
  const listingAdMediaPorts = deps?.listingAdMediaPorts ?? defaultListingAdMediaPorts;
  const runMediaPhases = deps?.runListingAdMediaPhases ?? runListingAdMediaPhases;

  const publish = useCallback(async () => {
    if (inFlightRef.current || publishState.status === 'uploading') return;
    inFlightRef.current = true;
    dispatch({ type: 'PUBLISH_START' });
    uiLogInfo('listingWizard.publish.start', {
      photosCount: wizardState.draft.photoIds.length,
      videosCount: wizardState.draft.videoIds.length,
      hasPublishProvider: Boolean(publishCtx),
    });
    try {
      // Upload is optional for now: Swagger `POST /ads` doesn't include media.
      // If uploader is not wired yet, we still allow publishing the listing itself.
      if (!uploadOne) {
        uiLogWarn('listingWizard.publish.upload_skipped_no_uploader', { totalMediaCount: items.length });
      }

      const mediaResult = await runMediaPhases({
        items,
        uploadOne,
        concurrency,
        ports: listingAdMediaPorts,
      });

      if (mediaResult.publishMerge) {
        dispatch({
          type: 'PUBLISH_MERGE_UPLOAD_RESULTS',
          uploadedById: mediaResult.publishMerge.uploadedById,
          failedById: mediaResult.publishMerge.failedById,
        });
      }

      if (mediaResult.kind === 'blocked_unsupported') {
        dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
        showBriefHintToast(i18n._(t`Некоторые файлы нельзя загрузить — выберите их заново`));
        uiLogWarn('listingWizard.publish.blocked_unsupported_uri', {
          unsupportedCount: mediaResult.unsupportedCount,
        });
        return;
      }

      if (mediaResult.uploadBatchLog) {
        uiLogInfo('listingWizard.publish.upload_batch.done', mediaResult.uploadBatchLog);
      }

      if (mediaResult.kind === 'blocked_upload_partial') {
        dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
        showBriefHintToast(i18n._(t`Не удалось загрузить часть медиа`));
        uiLogWarn('listingWizard.publish.upload_batch.failed', {
          failedCount: mediaResult.uploadBatchLog.failedCount,
        });
        return;
      }

      const mergedUploadedById: Record<LocalMediaItemId, UploadedMediaRef> = mediaResult.mergedUploadedById;

      const intent =
        isPatchExistingAd && flow.sourceAdId
          ? ({ kind: 'update' as const, adId: flow.sourceAdId })
          : ({ kind: 'create' as const });

      const persistResult = await runPersistPhase({
        draft: wizardState.draft,
        settings,
        intent,
        uploadedById: mergedUploadedById,
        ports: defaultListingAdPersistPorts,
      });

      if (persistResult.kind === 'blocked') {
        dispatch({ type: 'PUBLISH_FAIL', message: persistResult.reason });
        const toastMsg =
          persistResult.reason === 'missing_location'
            ? i18n._(t`Укажите адрес на карте`)
            : i18n._(t`Проверьте адрес и попробуйте ещё раз`);
        showBriefHintToast(toastMsg);
        uiLogWarn('listingWizard.publish.persist.blocked', {
          reason: persistResult.reason,
          intentKind: intent.kind,
        });
        return;
      }

      if (persistResult.kind === 'failed') {
        dispatch({ type: 'PUBLISH_FAIL', message: 'api_error' });
        showBriefHintToast(i18n._(t`Не удалось отправить объявление`));
        uiLogWarn('listingWizard.publish.persist.failed', {
          intentKind: intent.kind,
          error: persistResult.error,
        });
        return;
      }

      dispatch({ type: 'PUBLISH_SUCCESS' });
      showBriefHintToast(i18n._(t`Объявление отправлено на модерацию`));
      uiLogInfo(
        intent.kind === 'update' ? 'listingWizard.publish.update.success' : 'listingWizard.publish.create.success',
        {},
      );
    } finally {
      inFlightRef.current = false;
    }
  }, [
    concurrency,
    dispatch,
    flow.sourceAdId,
    i18n,
    isPatchExistingAd,
    items,
    listingAdMediaPorts,
    publishState.status,
    runMediaPhases,
    runPersistPhase,
    settings,
    uploadOne,
    wizardState.draft,
  ]);

  const retryFailed = useCallback(async () => {
    if (!uploadOne) return;
    const failedIds = Object.keys(publishState.failedById);
    if (failedIds.length === 0) return;

    uiLogInfo('listingWizard.publish.retry_failed.start', { failedCount: failedIds.length });

    const retryItems = items.filter((x) => failedIds.includes(x.id));
    if (retryItems.length === 0) return;

    const ensured: LocalMediaItem[] = [];
    const ensureFailedById: Record<LocalMediaItemId, string> = {};
    const tempFileUrisToCleanup: string[] = [];
    for (const it of retryItems) {
      const res = await ensureUploadableFileUriWithMeta(it.localUri, (it.meta as any) ?? undefined);
      if (!res.ok) {
        ensureFailedById[it.id] = res.reason === 'copy_failed' ? 'copy_failed' : 'unsupported_uri_scheme';
        continue;
      }
      if (res.didCopy) tempFileUrisToCleanup.push(res.uri);
      ensured.push(res.didCopy ? { ...it, localUri: res.uri } : it);
    }

    if (Object.keys(ensureFailedById).length > 0) {
      await defaultListingAdMediaPorts.cleanupTempFiles(tempFileUrisToCleanup);
      dispatch({
        type: 'PUBLISH_MERGE_UPLOAD_RESULTS',
        uploadedById: {},
        failedById: { ...publishState.failedById, ...ensureFailedById },
      });
      dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
      uiLogWarn('listingWizard.publish.retry_failed.blocked_unsupported_uri', {
        unsupportedCount: Object.keys(ensureFailedById).length,
      });
      return;
    }

    const plan = buildUploadPlan(ensured);
    if (Object.keys(plan.failedById).length > 0) {
      await defaultListingAdMediaPorts.cleanupTempFiles(tempFileUrisToCleanup);
      dispatch({
        type: 'PUBLISH_MERGE_UPLOAD_RESULTS',
        uploadedById: {},
        failedById: { ...publishState.failedById, ...plan.failedById },
      });
      dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
      uiLogWarn('listingWizard.publish.retry_failed.blocked_unsupported_uri', {
        unsupportedCount: Object.keys(plan.failedById).length,
      });
      return;
    }

    if (inFlightRef.current || publishState.status === 'uploading') return;
    inFlightRef.current = true;
    dispatch({ type: 'PUBLISH_START' });
    try {
      const res = await uploadMediaBatch({
        items: plan.uploadableItems,
        concurrency,
        uploadOne,
      });

      await defaultListingAdMediaPorts.cleanupTempFiles(tempFileUrisToCleanup);

      dispatch({
        type: 'PUBLISH_MERGE_UPLOAD_RESULTS',
        uploadedById: res.uploadedById,
        failedById: res.failedById,
      });

      uiLogInfo('listingWizard.publish.retry_failed.done', {
        retryCount: plan.uploadableItems.length,
        uploadedCount: Object.keys(res.uploadedById).length,
        failedCount: Object.keys(res.failedById).length,
      });

      if (Object.keys(res.failedById).length > 0) {
        dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
        return;
      }

      dispatch({ type: 'PUBLISH_SUCCESS' });
    } finally {
      inFlightRef.current = false;
    }
  }, [concurrency, dispatch, items, publishState.failedById, publishState.status, uploadOne]);

  const reset = useCallback(() => dispatch({ type: 'PUBLISH_RESET' }), [dispatch]);

  return {
    state: publishState,
    publish,
    retryFailed,
    reset,
    isLocked: publishState.status === 'uploading',
  };
}

