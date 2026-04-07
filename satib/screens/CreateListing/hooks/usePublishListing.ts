import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useCallback, useMemo, useRef } from 'react';
import * as FileSystem from 'expo-file-system/legacy';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { uiLogInfo, uiLogWarn } from '@/core/logger';
import {
  type LocalMediaItem,
  type LocalMediaItemId,
  useListingWizard,
} from '@/features/listing-wizard';

import { buildUploadPlan } from '../domain';
import { ensureUploadableFileUriWithMeta, uploadMediaBatch } from '../data';
import { useOptionalCreateListingPublish } from '../flow/CreateListingFlowProvider';

type UploadedMediaRef = {
  serverId: string;
  kind: 'photo' | 'video';
};

async function cleanupTempFiles(fileUris: string[]) {
  await Promise.all(
    fileUris.map(async (uri) => {
      if (!uri.startsWith('file://')) return;
      try {
        await FileSystem.deleteAsync(uri, { idempotent: true });
      } catch {
        // best-effort cleanup
      }
    }),
  );
}

export function usePublishListing(deps?: {
  uploadOne?: (item: LocalMediaItem) => Promise<UploadedMediaRef>;
  concurrency?: number;
}) {
  const { i18n } = useLingui();
  const { state: wizardState } = useListingWizard();
  const publishCtx = useOptionalCreateListingPublish();
  const publishState = publishCtx?.state ?? {
    status: 'idle' as const,
    errorMessage: null,
    uploadedById: {},
    failedById: {},
  };
  const dispatch = publishCtx?.dispatch ?? (() => undefined);
  const inFlightRef = useRef(false);

  const items = useMemo(
    () => {
      const ids = [...wizardState.draft.photoIds, ...wizardState.draft.videoIds];
      return ids.map((id) => wizardState.draft.mediaById[id]).filter((x): x is LocalMediaItem => Boolean(x));
    },
    [wizardState.draft.mediaById, wizardState.draft.photoIds, wizardState.draft.videoIds],
  );

  const uploadOne = deps?.uploadOne;
  const concurrency = deps?.concurrency ?? 2;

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
      if (!uploadOne) {
        // Пока нет реального API: оставляем поведение “скоро будет доступно”, но готовим каркас.
        showBriefHintToast(i18n._(t`Публикация скоро будет доступна`));
        dispatch({ type: 'PUBLISH_FAIL', message: 'publish_not_implemented' });
        uiLogWarn('listingWizard.publish.not_implemented', {});
        return;
      }

      const ensured: LocalMediaItem[] = [];
      const ensureFailedById: Record<LocalMediaItemId, string> = {};
      const tempFileUrisToCleanup: string[] = [];
      for (const it of items) {
        const res = await ensureUploadableFileUriWithMeta(it.localUri, (it.meta as any) ?? undefined);
        if (!res.ok) {
          ensureFailedById[it.id] = res.reason === 'copy_failed' ? 'copy_failed' : 'unsupported_uri_scheme';
          continue;
        }
        if (res.didCopy) tempFileUrisToCleanup.push(res.uri);
        ensured.push(res.didCopy ? { ...it, localUri: res.uri } : it);
      }

      if (Object.keys(ensureFailedById).length > 0) {
        await cleanupTempFiles(tempFileUrisToCleanup);
        dispatch({
          type: 'PUBLISH_MERGE_UPLOAD_RESULTS',
          uploadedById: {},
          failedById: { ...ensureFailedById },
        });
        dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
        showBriefHintToast(i18n._(t`Некоторые файлы нельзя загрузить — выберите их заново`));
        uiLogWarn('listingWizard.publish.blocked_unsupported_uri', {
          unsupportedCount: Object.keys(ensureFailedById).length,
        });
        return;
      }

      const plan = buildUploadPlan(ensured);
      if (Object.keys(plan.failedById).length > 0) {
        await cleanupTempFiles(tempFileUrisToCleanup);
        dispatch({
          type: 'PUBLISH_MERGE_UPLOAD_RESULTS',
          uploadedById: {},
          failedById: { ...plan.failedById },
        });
        dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
        showBriefHintToast(i18n._(t`Некоторые файлы нельзя загрузить — выберите их заново`));
        uiLogWarn('listingWizard.publish.blocked_unsupported_uri', {
          unsupportedCount: Object.keys(plan.failedById).length,
        });
        return;
      }

      const res = await uploadMediaBatch({
        items: plan.uploadableItems,
        concurrency,
        uploadOne,
      });

      await cleanupTempFiles(tempFileUrisToCleanup);

      dispatch({
        type: 'PUBLISH_MERGE_UPLOAD_RESULTS',
        uploadedById: res.uploadedById,
        failedById: res.failedById,
      });

      uiLogInfo('listingWizard.publish.upload_batch.done', {
        totalCount: plan.uploadableItems.length,
        uploadedCount: Object.keys(res.uploadedById).length,
        failedCount: Object.keys(res.failedById).length,
      });

      if (Object.keys(res.failedById).length > 0) {
        dispatch({ type: 'PUBLISH_FAIL', message: 'upload_failed' });
        showBriefHintToast(i18n._(t`Не удалось загрузить часть медиа`));
        uiLogWarn('listingWizard.publish.upload_batch.failed', {
          failedCount: Object.keys(res.failedById).length,
        });
        return;
      }

      // TODO(C2): create listing payload + API call.
      dispatch({ type: 'PUBLISH_SUCCESS' });
      showBriefHintToast(i18n._(t`Публикация скоро будет доступна`));
      uiLogInfo('listingWizard.publish.success_stub', {});
    } finally {
      inFlightRef.current = false;
    }
  }, [concurrency, dispatch, i18n, items, publishState.status, uploadOne]);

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
      await cleanupTempFiles(tempFileUrisToCleanup);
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
      await cleanupTempFiles(tempFileUrisToCleanup);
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

      await cleanupTempFiles(tempFileUrisToCleanup);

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

