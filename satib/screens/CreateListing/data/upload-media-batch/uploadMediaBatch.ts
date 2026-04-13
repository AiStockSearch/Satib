import type { LocalMediaItemId } from '@/features/listing-wizard';

import type {
  UploadMediaBatchItem,
  UploadMediaBatchItemSettledResult,
  UploadMediaBatchResult,
} from './types';

export async function uploadMediaBatch<TUploaded>(params: {
  items: UploadMediaBatchItem[];
  concurrency: number;
  uploadOne: (item: UploadMediaBatchItem) => Promise<TUploaded>;
  onItemSettled?: (
    item: UploadMediaBatchItem,
    result: UploadMediaBatchItemSettledResult<TUploaded>,
  ) => void;
}): Promise<UploadMediaBatchResult<TUploaded>> {
  const concurrency = Math.max(1, Math.floor(params.concurrency));
  const items = params.items;

  const uploadedById: Record<LocalMediaItemId, TUploaded> = {};
  const failedById: Record<LocalMediaItemId, string> = {};

  let cursor = 0;
  async function worker(): Promise<void> {
    for (;;) {
      const idx = cursor;
      cursor += 1;
      const item = items[idx];
      if (!item) return;

      try {
        const uploaded = await params.uploadOne(item);
        uploadedById[item.id] = uploaded;
        params.onItemSettled?.(item, { ok: true, uploaded });
      } catch (e) {
        const message = e instanceof Error ? e.message : 'Upload failed';
        failedById[item.id] = message;
        params.onItemSettled?.(item, { ok: false, error: message });
      }
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);

  return { uploadedById, failedById };
}

