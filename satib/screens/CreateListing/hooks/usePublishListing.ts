import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useCallback, useEffect, useMemo, useRef } from 'react';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { getGlobalAppLogger, uiLogError, uiLogInfo, uiLogWarn } from '@/core/logger';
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
import { createMediaPolicy, resolveVideoPolicyToastMessage } from '../domain/media';
import {
  useCreateListingFlowOptions,
  useOptionalCreateListingPublish,
} from '../flow/CreateListingFlowProvider';
import {
  mediaUploadFailureLogKey,
  persistHttpFailureLogKey,
  type PublishPipelineEvent,
  classifyListingPublishFailureSource,
  type ListingPublishFailureSource,
} from '../domain/publish';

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

function buildPublishFailAction(
  message: string,
  persistHttpStatus: number | null | undefined,
  err?: unknown
): {
  type: 'PUBLISH_FAIL';
  message: string;
  persistHttpStatus: number | null;
  failureSource: ListingPublishFailureSource;
} {
  const status = persistHttpStatus ?? null;
  return {
    type: 'PUBLISH_FAIL',
    message,
    persistHttpStatus: status,
    failureSource: classifyListingPublishFailureSource({ persistHttpStatus: status, err }),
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
  onPublishEvent?: (e: PublishPipelineEvent) => void;
}) {
  const { i18n } = useLingui();
  const onPublishEventRef = useRef(deps?.onPublishEvent);
  useEffect(() => {
    onPublishEventRef.current = deps?.onPublishEvent;
  }, [deps?.onPublishEvent]);
  const emit = useCallback((e: PublishPipelineEvent) => {
    onPublishEventRef.current?.(e);
  }, []);
  const { state: wizardState } = useListingWizard();
  const settings = deps?.settings ?? useSatibRuntimeSettings();
  const publishCtx = useOptionalCreateListingPublish();
  const appLogger = getGlobalAppLogger();
  const publishState = publishCtx?.state ?? {
    status: 'idle' as const,
    errorMessage: null,
    persistHttpStatus: null as number | null,
    failureSource: 'validation' as const,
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
        emit({
          type: 'persist_blocked',
          intent: intent.kind === 'update' ? 'update' : 'create',
          reason: 'missing_uploader',
        });
        dispatch(buildPublishFailAction('missing_uploader', null));
        showBriefHintToast(i18n._(t`Нельзя добавить новые фото без загрузки медиа`));
        uiLogWarn('listingWizard.publish.persist.blocked', {
          reason: 'missing_uploader',
          intentKind: intent.kind,
        });
        return;
      }

      emit({
        type: 'persist_started',
        intent: intent.kind === 'update' ? 'update' : 'create',
      });
      const persistResult = await runPersistPhase({
        draft: wizardState.draft,
        settings,
        intent,
        uploadedById: mergedUploadedById,
        ports: defaultListingAdPersistPorts,
      });

      if (persistResult.kind === 'blocked') {
        emit({
          type: 'persist_blocked',
          intent: intent.kind === 'update' ? 'update' : 'create',
          reason: persistResult.reason,
        });
        dispatch(buildPublishFailAction(persistResult.reason, null));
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
        emit({
          type: 'persist_failed',
          intent: intent.kind === 'update' ? 'update' : 'create',
          failureKey: persistHttpFailureLogKey(parsed.status),
          httpStatus: parsed.status ?? null,
        });
        dispatch(buildPublishFailAction(parsed.message, parsed.status, persistResult.error));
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

        emit({ type: 'media_prepare', total: items.length });
        const mediaAfterCreate = await runMediaPhases({
          items,
          uploadOne: createFlowUploadOne,
          concurrency,
          ports: listingAdMediaPorts,
          onMediaItemSettled: (item, result) => {
            const index = items.findIndex((i) => i.id === item.id);
            emit({
              type: 'media_item_done',
              itemId: item.id,
              mediaKind: item.kind,
              index: index >= 0 ? index : 0,
              ok: result.ok,
              errorKey: result.ok ? undefined : mediaUploadFailureLogKey(result.error),
            });
          },
        });

        if ('uploadBatchLog' in mediaAfterCreate && mediaAfterCreate.uploadBatchLog) {
          emit({
            type: 'media_batch_summary',
            uploadedCount: mediaAfterCreate.uploadBatchLog.uploadedCount,
            failedCount: mediaAfterCreate.uploadBatchLog.failedCount,
            totalCount: mediaAfterCreate.uploadBatchLog.totalCount,
          });
        }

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
          const uploadBatchLog =
            'uploadBatchLog' in mediaAfterCreate ? mediaAfterCreate.uploadBatchLog : undefined;
          const uploadedCount = Object.keys(mediaAfterCreate.mergedUploadedById).length;
          uiLogInfo('listingWizard.publish.create.media_after_create.upload.done', {
            adId: createdAdId,
            uploadedCount,
            kind: mediaAfterCreate.kind,
          });
          if (uploadBatchLog) {
            uiLogInfo('listingWizard.publish.create.media_after_create.upload.batch', {
              adId: createdAdId,
              uploadedCount: uploadBatchLog.uploadedCount,
              failedCount: uploadBatchLog.failedCount,
              totalCount: uploadBatchLog.totalCount,
            });
          }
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

      emit({
        type: 'persist_success',
        intent: intent.kind === 'update' ? 'update' : 'create',
        ...(persistResult.adId != null ? { adId: persistResult.adId } : {}),
      });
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
      emit,
      items,
      runMediaPhases,
      concurrency,
      listingAdMediaPorts,
    ]
  );

  const publish = useCallback(async () => {
    if (inFlightRef.current || publishState.status === 'uploading') return;
    const mediaPolicy = createMediaPolicy({
      categoryId: wizardState.draft.categoryId,
      categoryPathIds: wizardState.draft.categoryPath.map((segment) => segment.id),
      categoryPathTitles: wizardState.draft.categoryPath.map((segment) => segment.title),
    });
    if (mediaPolicy.pipeline.validateBeforeSubmit) {
      if (!mediaPolicy.capabilities.video.enabled && wizardState.draft.videoIds.length > 0) {
        dispatch(buildPublishFailAction('video_not_allowed', null));
        showBriefHintToast(
          resolveVideoPolicyToastMessage({
            messageKey: mediaPolicy.messages.videoNotAllowedForCategory,
            maxDurationSec: mediaPolicy.constraints.video.maxDurationSec,
            i18n,
          })
        );
        uiLogWarn('listingWizard.publish.validation.blocked', {
          reason: 'video_not_allowed',
          categoryId: wizardState.draft.categoryId,
        });
        return;
      }
      if (wizardState.draft.videoIds.length > mediaPolicy.constraints.video.maxCount) {
        dispatch(buildPublishFailAction('video_limit_reached', null));
        showBriefHintToast(
          resolveVideoPolicyToastMessage({
            messageKey: mediaPolicy.messages.videoLimitReached,
            maxDurationSec: mediaPolicy.constraints.video.maxDurationSec,
            i18n,
          })
        );
        uiLogWarn('listingWizard.publish.validation.blocked', {
          reason: 'video_limit_reached',
          categoryId: wizardState.draft.categoryId,
          maxCount: mediaPolicy.constraints.video.maxCount,
        });
        return;
      }
      for (const id of wizardState.draft.videoIds) {
        const item = wizardState.draft.mediaById[id];
        const durationMs = item?.meta?.durationMs ?? 0;
        const durationSec = Math.ceil(durationMs / 1000);
        if (durationSec > mediaPolicy.constraints.video.maxDurationSec) {
          dispatch(buildPublishFailAction('video_too_long', null));
          showBriefHintToast(
            resolveVideoPolicyToastMessage({
              messageKey: mediaPolicy.messages.videoTooLong,
              maxDurationSec: mediaPolicy.constraints.video.maxDurationSec,
              i18n,
            })
          );
          uiLogWarn('listingWizard.publish.validation.blocked', {
            reason: 'video_too_long',
            categoryId: wizardState.draft.categoryId,
            maxDurationSec: mediaPolicy.constraints.video.maxDurationSec,
            actualDurationSec: durationSec,
          });
          return;
        }
      }
    }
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
    emit({
      type: 'publish_started',
      photosCount: wizardState.draft.photoIds.length,
      videosCount: wizardState.draft.videoIds.length,
    });
    try {
      // Upload is optional for now: Swagger `POST /ads` doesn't include media.
      // If uploader is not wired yet, we still allow publishing the listing itself.
      if (!uploadOne) {
        emit({ type: 'upload_skipped_no_uploader', totalMediaCount: items.length });
        uiLogWarn('listingWizard.publish.upload_skipped_no_uploader', {
          totalMediaCount: items.length,
        });
      }

      emit({ type: 'media_prepare', total: items.length });
      const mediaResult = await runMediaPhases({
        items,
        uploadOne,
        concurrency,
        ports: listingAdMediaPorts,
        onMediaItemSettled: (item, result) => {
          const index = items.findIndex((i) => i.id === item.id);
          emit({
            type: 'media_item_done',
            itemId: item.id,
            mediaKind: item.kind,
            index: index >= 0 ? index : 0,
            ok: result.ok,
            errorKey: result.ok ? undefined : mediaUploadFailureLogKey(result.error),
          });
        },
      });

      if (mediaResult.publishMerge) {
        dispatch({
          type: 'PUBLISH_MERGE_UPLOAD_RESULTS',
          uploadedById: mediaResult.publishMerge.uploadedById,
          failedById: mediaResult.publishMerge.failedById,
        });
      }

      if (mediaResult.kind === 'blocked_unsupported') {
        dispatch(buildPublishFailAction('upload_failed', null));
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
        emit({
          type: 'media_batch_summary',
          uploadedCount: mediaResult.uploadBatchLog.uploadedCount,
          failedCount: mediaResult.uploadBatchLog.failedCount,
          totalCount: mediaResult.uploadBatchLog.totalCount,
        });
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
        dispatch(buildPublishFailAction('upload_failed', null));
        showBriefHintToast(i18n._(t`Не удалось загрузить часть медиа`));
        uiLogWarn('listingWizard.publish.upload_batch.failed', {
          failedCount: mediaResult.uploadBatchLog.failedCount,
        });
        return;
      }

      const mergedUploadedById: Record<LocalMediaItemId, UploadedMediaRef> =
        mediaResult.mergedUploadedById;

      await runPersistTail(mergedUploadedById);
    } catch (error) {
      const fallbackMsg = i18n._(t`Не удалось отправить объявление`);
      dispatch(buildPublishFailAction(fallbackMsg, null, error));
      showBriefHintToast(fallbackMsg);
      uiLogError('listingWizard.publish.unexpected_error', {
        error,
        flowMode: flow.flowMode,
        sourceAdId: flow.sourceAdId ?? undefined,
      });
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
    emit,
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
    emit({ type: 'retry_started', failedCount: failedIds.length });
    dispatch({ type: 'PUBLISH_START' });
    try {
      emit({ type: 'media_prepare', total: retryItems.length });
      const mediaResult = await runMediaPhases({
        items: retryItems,
        uploadOne,
        concurrency,
        ports: listingAdMediaPorts,
        onMediaItemSettled: (item, result) => {
          const index = retryItems.findIndex((i) => i.id === item.id);
          emit({
            type: 'media_item_done',
            itemId: item.id,
            mediaKind: item.kind,
            index: index >= 0 ? index : 0,
            ok: result.ok,
            errorKey: result.ok ? undefined : mediaUploadFailureLogKey(result.error),
          });
        },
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
        dispatch(buildPublishFailAction('upload_failed', null));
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
        emit({
          type: 'media_batch_summary',
          uploadedCount: mediaResult.uploadBatchLog.uploadedCount,
          failedCount: mediaResult.uploadBatchLog.failedCount,
          totalCount: mediaResult.uploadBatchLog.totalCount,
        });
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
          dispatch(buildPublishFailAction('upload_failed', null));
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
        dispatch(buildPublishFailAction('upload_failed', null));
        return;
      }

      if (!merged) {
        uiLogWarn('listingWizard.publish.retry_failed.merge_missing', {});
        dispatch(buildPublishFailAction('upload_failed', null));
        return;
      }

      const fullUploadedById: Record<LocalMediaItemId, UploadedMediaRef> = {
        ...publishState.uploadedById,
        ...merged.uploadedById,
      };
      await runPersistTail(fullUploadedById);
    } catch (error) {
      const fallbackMsg = i18n._(t`Не удалось отправить объявление`);
      dispatch(buildPublishFailAction(fallbackMsg, null, error));
      showBriefHintToast(fallbackMsg);
      uiLogError('listingWizard.publish.retry_failed.unexpected_error', {
        error,
        failedCount: failedIds.length,
      });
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
    emit,
  ]);

  const reset = useCallback(() => dispatch({ type: 'PUBLISH_RESET' }), [dispatch]);
  const canRetryFailedMedia = useMemo(() => {
    if (!uploadOne) return false;
    return Object.keys(publishState.failedById).length > 0;
  }, [uploadOne, publishState.failedById]);

  return {
    state: publishState,
    publish,
    retryFailed,
    reset,
    isLocked: publishState.status === 'uploading',
    canRetryFailedMedia,
  };
}
