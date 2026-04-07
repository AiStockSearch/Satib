import type { LocalMediaItem, LocalMediaItemId } from '@/features/listing-wizard';

export type UploadMediaBatchItem = LocalMediaItem;

export type UploadMediaBatchResult<TUploaded> = {
  uploadedById: Record<LocalMediaItemId, TUploaded>;
  failedById: Record<LocalMediaItemId, string>;
};

