import type { LocalMediaItem, LocalMediaItemId } from '@/features/listing-wizard';

import { normalizeUploadUri } from '../../data/normalize-upload-uri';

import type { BuildUploadPlanResult } from './types';

export function buildUploadPlan(items: LocalMediaItem[]): BuildUploadPlanResult {
  const failedById: Record<LocalMediaItemId, string> = {};

  const uploadableItems = items.filter((it) => {
    const normalized = normalizeUploadUri(it.localUri);
    if (!normalized.ok) {
      failedById[it.id] = 'unsupported_uri_scheme';
      return false;
    }
    return true;
  });

  return { uploadableItems, failedById };
}

