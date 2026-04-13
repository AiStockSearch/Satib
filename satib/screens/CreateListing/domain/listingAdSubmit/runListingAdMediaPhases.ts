import type { LocalMediaItem, LocalMediaItemId } from '@/features/listing-wizard';

import type { UploadMediaBatchItem, UploadMediaBatchItemSettledResult } from '../../data/upload-media-batch/types';
import { isRemoteListingMediaUri, listingRemotePhotoServerId } from '../listingRemoteMediaIds';

import type { ListingAdMediaPorts, UploadedListingMediaRef } from './mediaPorts';

export type ListingAdPublishMergePayload = {
  uploadedById: Record<LocalMediaItemId, UploadedListingMediaRef>;
  failedById: Record<LocalMediaItemId, string>;
};

export type RunListingAdMediaPhasesResult =
  | {
      kind: 'success';
      mergedUploadedById: Record<LocalMediaItemId, UploadedListingMediaRef>;
      publishMerge?: ListingAdPublishMergePayload;
      uploadBatchLog?: { totalCount: number; uploadedCount: number; failedCount: number };
    }
  | {
      kind: 'blocked_unsupported';
      publishMerge: ListingAdPublishMergePayload;
      unsupportedCount: number;
    }
  | {
      kind: 'blocked_upload_partial';
      /** Совпадает с `publishMerge.uploadedById`; нужен для `runPersistTail` после partial batch. */
      mergedUploadedById: Record<LocalMediaItemId, UploadedListingMediaRef>;
      publishMerge: ListingAdPublishMergePayload;
      uploadBatchLog: { totalCount: number; uploadedCount: number; failedCount: number };
    };

function buildRemoteUploadedRefs(items: LocalMediaItem[]): Record<LocalMediaItemId, UploadedListingMediaRef> {
  const out: Record<LocalMediaItemId, UploadedListingMediaRef> = {};
  for (const it of items) {
    if (it.kind !== 'photo') continue;
    if (!isRemoteListingMediaUri(it.localUri)) continue;
    const sid = listingRemotePhotoServerId(it.id);
    if (sid) out[it.id] = { serverId: sid, kind: 'photo' };
  }
  return out;
}

export type RunListingAdMediaPhasesOnMediaItemSettled = (
  item: UploadMediaBatchItem,
  result: UploadMediaBatchItemSettledResult<UploadedListingMediaRef>,
) => void;

export type RunListingAdMediaPhasesInput = {
  items: LocalMediaItem[];
  uploadOne: ((item: LocalMediaItem) => Promise<UploadedListingMediaRef>) | undefined;
  concurrency: number;
  ports: ListingAdMediaPorts;
  onMediaItemSettled?: RunListingAdMediaPhasesOnMediaItemSettled;
};

/**
 * Фазы MEDIA_PREP + MEDIA_UPLOAD: remote refs → ensure → buildUploadPlan → uploadMediaBatch.
 * Без React, без publish-context. Ошибки unsupported / partial batch — отдельные ветки результата.
 */
export async function runListingAdMediaPhases(input: RunListingAdMediaPhasesInput): Promise<RunListingAdMediaPhasesResult> {
  const { items, uploadOne, concurrency, ports, onMediaItemSettled } = input;
  const remoteUploadedRefs = buildRemoteUploadedRefs(items);

  if (!uploadOne) {
    return { kind: 'success', mergedUploadedById: { ...remoteUploadedRefs } };
  }

  const itemsNeedingLocalUpload = items.filter((it) => !isRemoteListingMediaUri(it.localUri));

  const ensured: LocalMediaItem[] = [];
  const ensureFailedById: Record<LocalMediaItemId, string> = {};
  const tempFileUrisToCleanup: string[] = [];

  for (const it of itemsNeedingLocalUpload) {
    const res = await ports.ensureUploadableFileUriWithMeta(
      it.localUri,
      (it.meta as { assetId?: string } | undefined) ?? undefined,
    );
    if (!res.ok) {
      ensureFailedById[it.id] = res.reason === 'copy_failed' ? 'copy_failed' : 'unsupported_uri_scheme';
      continue;
    }
    if (res.didCopy) tempFileUrisToCleanup.push(res.uri);
    ensured.push(res.didCopy ? { ...it, localUri: res.uri } : it);
  }

  if (Object.keys(ensureFailedById).length > 0) {
    await ports.cleanupTempFiles(tempFileUrisToCleanup);
    return {
      kind: 'blocked_unsupported',
      publishMerge: { uploadedById: {}, failedById: { ...ensureFailedById } },
      unsupportedCount: Object.keys(ensureFailedById).length,
    };
  }

  let mergedUploadedById: Record<LocalMediaItemId, UploadedListingMediaRef> = { ...remoteUploadedRefs };

  const plan = ports.buildUploadPlan(ensured);
  if (Object.keys(plan.failedById).length > 0) {
    await ports.cleanupTempFiles(tempFileUrisToCleanup);
    return {
      kind: 'blocked_unsupported',
      publishMerge: { uploadedById: {}, failedById: { ...plan.failedById } },
      unsupportedCount: Object.keys(plan.failedById).length,
    };
  }

  if (plan.uploadableItems.length > 0) {
    const res = await ports.uploadMediaBatch({
      items: plan.uploadableItems,
      concurrency,
      uploadOne,
      ...(onMediaItemSettled ? { onItemSettled: onMediaItemSettled } : {}),
    });

    await ports.cleanupTempFiles(tempFileUrisToCleanup);

    mergedUploadedById = { ...res.uploadedById, ...remoteUploadedRefs };

    const uploadBatchLog = {
      totalCount: plan.uploadableItems.length,
      uploadedCount: Object.keys(res.uploadedById).length,
      failedCount: Object.keys(res.failedById).length,
    };

    if (Object.keys(res.failedById).length > 0) {
      return {
        kind: 'blocked_upload_partial',
        mergedUploadedById,
        publishMerge: { uploadedById: mergedUploadedById, failedById: res.failedById },
        uploadBatchLog,
      };
    }

    return {
      kind: 'success',
      mergedUploadedById,
      publishMerge: { uploadedById: mergedUploadedById, failedById: {} },
      uploadBatchLog,
    };
  }

  await ports.cleanupTempFiles(tempFileUrisToCleanup);
  mergedUploadedById = { ...remoteUploadedRefs };
  return {
    kind: 'success',
    mergedUploadedById,
    publishMerge: { uploadedById: mergedUploadedById, failedById: {} },
  };
}
