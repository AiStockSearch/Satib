import type { LocalMediaItem, LocalMediaItemId } from '@/features/listing-wizard';

import { normalizeUploadUri } from '../../data/normalize-upload-uri';

import type { BuildUploadPlanResult } from './types';

function inferMimeTypeFromUri(uri: string): string {
  const base = String(uri ?? '').split('?')[0] ?? '';
  const dot = base.lastIndexOf('.');
  const ext = dot > 0 ? base.slice(dot + 1).toLowerCase() : '';
  switch (ext) {
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    case 'png':
      return 'image/png';
    case 'webp':
      return 'image/webp';
    case 'heic':
      return 'image/heic';
    case 'heif':
      return 'image/heif';
    default:
      return '';
  }
}

function isSupportedAdImageMime(mimeType: string): boolean {
  const mt = String(mimeType ?? '').trim().toLowerCase();
  // Backend for ads often rejects HEIC/HEIF; keep the allowlist tight.
  return mt === 'image/jpeg' || mt === 'image/png' || mt === 'image/webp';
}

export function buildUploadPlan(items: LocalMediaItem[]): BuildUploadPlanResult {
  const failedById: Record<LocalMediaItemId, string> = {};

  const uploadableItems = items.filter((it) => {
    const normalized = normalizeUploadUri(it.localUri);
    if (!normalized.ok) {
      failedById[it.id] = 'unsupported_uri_scheme';
      return false;
    }

    // Ads upload: validate photo mime upfront to avoid network 400 "Недопустимый тип файла".
    if (it.kind === 'photo') {
      const mt =
        typeof it.meta?.mimeType === 'string' && it.meta.mimeType.trim().length > 0
          ? it.meta.mimeType
          : inferMimeTypeFromUri(it.localUri);
      if (mt && !isSupportedAdImageMime(mt)) {
        failedById[it.id] = 'unsupported_mime_type';
        return false;
      }
    }
    return true;
  });

  return { uploadableItems, failedById };
}

