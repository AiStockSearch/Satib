import type { LocalMediaItem, LocalMediaItemId } from '@/features/listing-wizard';

export type BuildUploadPlanResult = {
  uploadableItems: LocalMediaItem[];
  failedById: Record<LocalMediaItemId, string>;
};

