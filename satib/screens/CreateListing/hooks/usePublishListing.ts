import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useCallback, useMemo, useRef } from 'react';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { getGlobalAppLogger, uiLogInfo, uiLogWarn } from '@/core/logger';
import { isAdBlockedApiError, parseApiError } from '@/api/http/httpError';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import { filesApi } from '@/api/files/filesApi';
import {
  type LocalMediaItem,
  type LocalMediaItemId,
  useListingWizard,
} from '@/features/listing-wizard';

import {
  defaultListingAdMediaPorts,
  defaultListingAdPersistPorts,
  listingRemotePhotoServerId,
  runListingAdMediaPhases,
  runListingAdPersistPhase,
  type RunListingAdMediaPhasesInput,
  type RunListingAdMediaPhasesResult,
  type RunListingAdPersistPhaseInput,
  type ListingAdPersistResult,
  type ListingAdMediaPorts,
} from '../domain';
import {
  useCreateListingFlowOptions,
  useOptionalCreateListingPublish,
} from '../flow/CreateListingFlowProvider';

type UploadedMediaRef = {
  serverId: string;
  kind: 'photo' | 'video';
};

export type ListingAdPersistPhaseFn = (
  input: RunListingAdPersistPhaseInput
) => Promise<ListingAdPersistResult>;

export type ListingAdMediaPhasesFn = (
  input: RunListingAdMediaPhasesInput
) => Promise<RunListingAdMediaPhasesResult>;

/**
 * Сводит publish-merge для retry: сохраняет ошибки вне retry-множества, снимает failed для успешно
 * перезалитых id, для partial — накладывает новые batch-ошибки.
 */
export function computeRetryPublishMerge(
  baseFailed: Record<LocalMediaItemId, string>,
  retryIds: LocalMediaItemId[],
  mediaResult: RunListingAdMediaPhasesResult
): {
  uploadedById: Record<LocalMediaItemId, UploadedMediaRef>;
  failedById: Record<LocalMediaItemId, string>;
} | null {
  if (!mediaResult.publishMerge) return null;
  const pm = mediaResult.publishMerge;
  const retrySet = new Set(retryIds);

  if (mediaResult.kind === 'blocked_unsupported') {
    return {
      uploadedById: pm.uploadedById,
      failedById: { ...baseFailed, ...pm.failedById },
    };
  }

  const nextFailed: Record<LocalMediaItemId, string> = { ...baseFailed };
  for (const id of Object.keys(pm.uploadedById)) {
    if (retrySet.has(id)) {
      delete nextFailed[id];
    }
  }
  if (mediaResult.kind === 'blocked_upload_partial') {
    Object.assign(nextFailed, pm.failedById);
  }

  return {
    uploadedById: pm.uploadedById,
    failedById: nextFailed,
  };
}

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
  const appLogger = getGlobalAppLogger();
  const publishState = publishCtx?.state ?? {
    status: 'idle' as const,
    errorMessage: null,
    persistHttpStatus: null as number | null,
    uploadedById: {},
    failedById: {},
  };
  const dispatch = publishCtx?.dispatch ?? (() => undefined);
  const inFlightRef = useRef(false);
  const asyncPhotoAttachHintShownRef = useRef(false);
  const flow = useCreateListingFlowOptions();
  const isPatchExistingAd =
    Boolean(flow.sourceAdId) && (flow.flowMode === 'republish' || flow.flowMode === 'edit');

  const items = useMemo(() => {
    const ids = [...wizardState.draft.photoIds, ...wizardState.draft.videoIds];
    return ids
      .map((id) => wizardState.draft.mediaById[id])
      .filter((x): x is LocalMediaItem => Boolean(x));
  }, [wizardState.draft.mediaById, wizardState.draft.photoIds, wizardState.draft.videoIds]);

  const canUseDefaultFilesUploader =
    typeof FormData !== 'undefined' && process.env.NODE_ENV !== 'test';
  const uploadOne =
    deps?.uploadOne ??
    (canUseDefaultFilesUploader && isPatchExistingAd && flow.sourceAdId
      ? async (item: LocalMediaItem) => {
          const adId = flow.sourceAdId!;
          const dto = await filesApi.uploadFile({
            fileUri: item.localUri,
            mimeType: item.meta?.mimeType,
            sizeBytes: item.meta?.sizeBytes,
            target: { type: 'ad-image', adId },
          });
          return { serverId: dto.id, kind: item.kind };
        }
      : undefined);
  const concurrency = deps?.concurrency ?? 2;
  const runPersistPhase = deps?.runPersistPhase ?? runListingAdPersistPhase;
  const listingAdMediaPorts = deps?.listingAdMediaPorts ?? defaultListingAdMediaPorts;
  const runMediaPhases = deps?.runListingAdMediaPhases ?? runListingAdMediaPhases;

  const runPersistTail = useCallback(
    async (mergedUploadedById: Record<LocalMediaItemId, UploadedMediaRef>) => {
      const intent =
        isPatchExistingAd && flow.sourceAdId
          ? { kind: 'update' as const, adId: flow.sourceAdId }
          : { kind: 'create' as const };
      let shouldShowAsyncPhotoAttachHint = false;

      const hasNewLocalPhotos = wizardState.draft.photoIds.some(
        (id) => listingRemotePhotoServerId(id) == null
      );
      if (intent.kind === 'update' && !uploadOne && hasNewLocalPhotos) {
        dispatch({ type: 'PUBLISH_FAIL', message: 'missing_uploader' });
        showBriefHintToast(i18n._(t`Нельзя добавить новые фото без загрузки медиа`));
        uiLogWarn('listingWizard.publish.persist.blocked', {
          reason: 'missing_uploader',
          intentKind: intent.kind,
        });
        return;
      }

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
        if (persistResult.reason === 'unknown_region') {
          uiLogWarn('listingWizard.region.resolve.failed', {
            intentKind: intent.kind,
            regionResolveSource: persistResult.diagnostics?.regionResolveSource ?? 'not_found',
          });
        }
        uiLogWarn('listingWizard.publish.persist.blocked', {
          reason: persistResult.reason,
          intentKind: intent.kind,
        });
        return;
      }

      if (persistResult.kind === 'failed') {
        const fallbackMsg = i18n._(t`Не удалось отправить объявление`);
        const parsed = parseApiError(persistResult.error, fallbackMsg);
        dispatch({
          type: 'PUBLISH_FAIL',
          message: parsed.message,
          persistHttpStatus: parsed.status,
        });
        if (!isAdBlockedApiError(parsed.status, parsed.message)) {
          showBriefHintToast(parsed.message);
        }
        uiLogWarn('listingWizard.publish.persist.failed', {
          intentKind: intent.kind,
          error: persistResult.error,
          apiStatus: parsed.status,
          adBlocked: isAdBlockedApiError(parsed.status, parsed.message),
        });
        return;
      }

      if (intent.kind === 'create' && !uploadOne && hasNewLocalPhotos && persistResult.adId) {
        const createdAdId = persistResult.adId;
        shouldShowAsyncPhotoAttachHint = true;
        uiLogInfo('listingWizard.publish.create.media_after_create.start', {
          adId: createdAdId,
          itemsCount: items.length,
        });
        const createFlowUploadOne = async (item: LocalMediaItem) => {
          const dto = await filesApi.uploadFile({
            fileUri: item.localUri,
            mimeType: item.meta?.mimeType,
            sizeBytes: item.meta?.sizeBytes,
            target: { type: 'ad-image', adId: createdAdId },
          });
          return { serverId: dto.id, kind: item.kind };
        };

        const mediaAfterCreate = await runMediaPhases({
          items,
          uploadOne: createFlowUploadOne,
          concurrency,
          ports: listingAdMediaPorts,
        });

        if (mediaAfterCreate.kind === 'blocked_unsupported') {
          uiLogWarn('listingWizard.publish.create.media_after_create.blocked_unsupported', {
            adId: createdAdId,
            unsupportedCount: mediaAfterCreate.unsupportedCount,
          });
          showBriefHintToast(i18n._(t`Объявление создано, но часть медиа не удалось загрузить`));
          uiLogWarn('listingWizard.publish.create.media_after_create.unsupported', {
            adId: createdAdId,
            unsupportedCount: mediaAfterCreate.unsupportedCount,
          });
        } else {
          const uploadedCount = Object.keys(mediaAfterCreate.mergedUploadedById).length;
          uiLogInfo('listingWizard.publish.create.media_after_create.upload.done', {
            adId: createdAdId,
            uploadedCount,
            kind: mediaAfterCreate.kind,
          });
          uiLogInfo('listingWizard.publish.create.media_after_create.attach_by_ad_id_only', {
            adId: createdAdId,
          });
        }
      }

      if (persistResult.diagnostics?.regionResolveSource === 'by_name') {
        uiLogInfo('listingWizard.region.resolve.fallback_by_name', {
          intentKind: intent.kind,
        });
      }

      dispatch({ type: 'PUBLISH_SUCCESS' });
      showBriefHintToast(i18n._(t`Объявление отправлено на модерацию`));
      if (shouldShowAsyncPhotoAttachHint && !asyncPhotoAttachHintShownRef.current) {
        showBriefHintToast(i18n._(t`Фото загружены. Привязка к объявлению завершается на сервере`));
        asyncPhotoAttachHintShownRef.current = true;
      }
      uiLogInfo(
        intent.kind === 'update'
          ? 'listingWizard.publish.update.success'
          : 'listingWizard.publish.create.success',
        {}
      );
    },
    [
      dispatch,
      flow.sourceAdId,
      i18n,
      isPatchExistingAd,
      runPersistPhase,
      settings,
      uploadOne,
      wizardState.draft,
    ]
  );

  const publish = useCallback(async () => {
    if (inFlightRef.current || publishState.status === 'uploading') return;
    inFlightRef.current = true;
    dispatch({ type: 'PUBLISH_START' });
    uiLogInfo('listingWizard.publish.start', {
      photosCount: wizardState.draft.photoIds.length,
      videosCount: wizardState.draft.videoIds.length,
      hasPublishProvider: Boolean(publishCtx),
    });
    appLogger?.logUiAction({
      actionId: 'listing.publish.start',
      screen: 'CreateListing',
      target: 'PublishAction',
      params: {
        photosCount: wizardState.draft.photoIds.length,
        videosCount: wizardState.draft.videoIds.length,
      },
    });
    try {
      // Upload is optional for now: Swagger `POST /ads` doesn't include media.
      // If uploader is not wired yet, we still allow publishing the listing itself.
      if (!uploadOne) {
        uiLogWarn('listingWizard.publish.upload_skipped_no_uploader', {
          totalMediaCount: items.length,
        });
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
        const reasons = Object.values(mediaResult.publishMerge.failedById ?? {});
        const hasUnsupportedMime = reasons.includes('unsupported_mime_type');
        const hasUnsupportedUri = reasons.includes('unsupported_uri_scheme');
        const hasCopyFailed = reasons.includes('copy_failed');

        const toastMsg = hasUnsupportedMime
          ? i18n._(t`Некоторые фото в неподдерживаемом формате. Выберите JPG/PNG/WebP`)
          : i18n._(t`Некоторые файлы нельзя загрузить — выберите их заново`);
        showBriefHintToast(toastMsg);

        uiLogWarn('listingWizard.publish.blocked_unsupported', {
          unsupportedCount: mediaResult.unsupportedCount,
          hasUnsupportedMime,
          hasUnsupportedUri,
          hasCopyFailed,
        });
        return;
      }

      if (mediaResult.uploadBatchLog) {
        uiLogInfo('listingWizard.publish.upload_batch.done', mediaResult.uploadBatchLog);
      }

      if (mediaResult.kind === 'blocked_upload_partial') {
        if (isPatchExistingAd) {
          uiLogWarn('listingWizard.publish.upload_batch.partial_then_persist', {
            failedCount: mediaResult.uploadBatchLog.failedCount,
            uploadedCount: mediaResult.uploadBatchLog.uploadedCount,
          });
          showBriefHintToast(
            i18n._(t`Не удалось загрузить часть фото. Объявление всё равно будет сохранено.`)
          );
          await runPersistTail(mediaResult.mergedUploadedById);
          return;
        }
        dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
        showBriefHintToast(i18n._(t`Не удалось загрузить часть медиа`));
        uiLogWarn('listingWizard.publish.upload_batch.failed', {
          failedCount: mediaResult.uploadBatchLog.failedCount,
        });
        return;
      }

      const mergedUploadedById: Record<LocalMediaItemId, UploadedMediaRef> =
        mediaResult.mergedUploadedById;

      await runPersistTail(mergedUploadedById);
    } finally {
      inFlightRef.current = false;
    }
  }, [
    appLogger,
    concurrency,
    dispatch,
    flow.sourceAdId,
    i18n,
    isPatchExistingAd,
    items,
    listingAdMediaPorts,
    publishState.status,
    runMediaPhases,
    runPersistTail,
    settings,
    uploadOne,
    wizardState.draft,
  ]);

  const retryFailed = useCallback(async () => {
    if (!uploadOne) return;
    const failedIds = Object.keys(publishState.failedById);
    if (failedIds.length === 0) return;

    uiLogInfo('listingWizard.publish.retry_failed.start', { failedCount: failedIds.length });
    appLogger?.logUiAction({
      actionId: 'listing.publish.retry_failed.start',
      screen: 'CreateListing',
      target: 'RetryFailedAction',
      params: { failedCount: failedIds.length },
    });

    const retryItems = items.filter((x) => failedIds.includes(x.id));
    if (retryItems.length === 0) return;

    if (inFlightRef.current || publishState.status === 'uploading') return;
    inFlightRef.current = true;
    const baseFailed = publishState.failedById;
    const retryIdList = retryItems.map((x) => x.id);
    dispatch({ type: 'PUBLISH_START' });
    try {
      const mediaResult = await runMediaPhases({
        items: retryItems,
        uploadOne,
        concurrency,
        ports: listingAdMediaPorts,
      });

      const merged = computeRetryPublishMerge(baseFailed, retryIdList, mediaResult);
      if (merged) {
        dispatch({
          type: 'PUBLISH_MERGE_UPLOAD_RESULTS',
          uploadedById: merged.uploadedById,
          failedById: merged.failedById,
        });
      }

      if (mediaResult.kind === 'blocked_unsupported') {
        dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
        const reasons = Object.values(mediaResult.publishMerge.failedById ?? {});
        uiLogWarn('listingWizard.publish.retry_failed.blocked_unsupported', {
          unsupportedCount: mediaResult.unsupportedCount,
          hasUnsupportedMime: reasons.includes('unsupported_mime_type'),
          hasUnsupportedUri: reasons.includes('unsupported_uri_scheme'),
          hasCopyFailed: reasons.includes('copy_failed'),
        });
        return;
      }

      if (mediaResult.uploadBatchLog) {
        uiLogInfo('listingWizard.publish.retry_failed.done', {
          retryCount: mediaResult.uploadBatchLog.totalCount,
          uploadedCount: mediaResult.uploadBatchLog.uploadedCount,
          failedCount: mediaResult.uploadBatchLog.failedCount,
        });
      } else if (mediaResult.kind === 'success') {
        uiLogInfo('listingWizard.publish.retry_failed.done', {
          retryCount: 0,
          uploadedCount: Object.keys(mediaResult.mergedUploadedById).length,
          failedCount: 0,
        });
      }

      if (mediaResult.kind === 'blocked_upload_partial') {
        if (!merged) {
          uiLogWarn('listingWizard.publish.retry_failed.merge_missing', {});
          dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
          return;
        }
        if (isPatchExistingAd) {
          uiLogWarn('listingWizard.publish.retry_failed.partial_then_persist', {
            failedCount: mediaResult.uploadBatchLog.failedCount,
          });
          showBriefHintToast(
            i18n._(t`Не удалось загрузить часть фото. Объявление всё равно будет сохранено.`)
          );
          const fullUploadedById: Record<LocalMediaItemId, UploadedMediaRef> = {
            ...publishState.uploadedById,
            ...merged.uploadedById,
          };
          await runPersistTail(fullUploadedById);
          return;
        }
        dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
        return;
      }

      if (!merged) {
        uiLogWarn('listingWizard.publish.retry_failed.merge_missing', {});
        dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
        return;
      }

      const fullUploadedById: Record<LocalMediaItemId, UploadedMediaRef> = {
        ...publishState.uploadedById,
        ...merged.uploadedById,
      };
      await runPersistTail(fullUploadedById);
    } finally {
      inFlightRef.current = false;
    }
  }, [
    appLogger,
    concurrency,
    dispatch,
    i18n,
    isPatchExistingAd,
    items,
    listingAdMediaPorts,
    publishState.failedById,
    publishState.status,
    publishState.uploadedById,
    runMediaPhases,
    runPersistTail,
    uploadOne,
  ]);

  const reset = useCallback(() => dispatch({ type: 'PUBLISH_RESET' }), [dispatch]);

  return {
    state: publishState,
    publish,
    retryFailed,
    reset,
    isLocked: publishState.status === 'uploading',
  };
}
