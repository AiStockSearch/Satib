import type { NormalizeUploadUriResult } from './types';

export function normalizeUploadUri(inputUri: string): NormalizeUploadUriResult {
  if (typeof inputUri !== 'string' || inputUri.length === 0) return { ok: false, reason: 'unsupported_scheme' };

  // iOS Photos framework asset URI (needs copy/export to file:// before upload).
  if (inputUri.startsWith('ph://')) return { ok: false, reason: 'unsupported_scheme' };

  // Android content provider URI (needs resolver/copy to file:// before upload).
  if (inputUri.startsWith('content://')) return { ok: false, reason: 'unsupported_scheme' };

  return { ok: true, uri: inputUri };
}
