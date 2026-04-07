import * as FileSystem from 'expo-file-system/legacy';
import * as MediaLibrary from 'expo-media-library';

import type { EnsureUploadableFileUriResult } from './types';

function inferExtensionFromUri(uri: string): string {
  const q = uri.split('?')[0] ?? uri;
  const dot = q.lastIndexOf('.');
  if (dot <= 0 || dot === q.length - 1) return '';
  const ext = q.slice(dot + 1).toLowerCase();
  if (!/^[a-z0-9]+$/.test(ext)) return '';
  return ext;
}

export async function ensureUploadableFileUri(inputUri: string): Promise<EnsureUploadableFileUriResult> {
  if (typeof inputUri !== 'string' || inputUri.length === 0) return { ok: false, reason: 'unsupported_scheme' };

  // Already uploadable.
  if (inputUri.startsWith('file://')) return { ok: true, uri: inputUri, didCopy: false };

  // Android content provider URI: try to copy to cacheDirectory.
  if (inputUri.startsWith('content://')) {
    const base = FileSystem.cacheDirectory;
    if (!base) return { ok: false, reason: 'copy_failed' };

    const ext = inferExtensionFromUri(inputUri);
    const dst = `${base}listing-wizard-upload-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext ? `.${ext}` : ''}`;
    try {
      await FileSystem.copyAsync({ from: inputUri, to: dst });
      return { ok: true, uri: dst, didCopy: true };
    } catch {
      return { ok: false, reason: 'copy_failed' };
    }
  }

  // iOS Photos framework (ph://) requires explicit export via MediaLibrary.
  if (inputUri.startsWith('ph://')) {
    // We cannot derive assetId from ph:// reliably. Caller should pass a `file://` uri
    // or ensure this ph:// was produced by ImagePicker (which provides assetId in meta).
    return { ok: false, reason: 'unsupported_scheme' };
  }

  return { ok: false, reason: 'unsupported_scheme' };
}

export async function ensureUploadableFileUriWithMeta(
  inputUri: string,
  meta: { assetId?: string } | undefined,
): Promise<EnsureUploadableFileUriResult> {
  if (!inputUri.startsWith('ph://')) return ensureUploadableFileUri(inputUri);

  const assetId = meta?.assetId;
  if (!assetId) return { ok: false, reason: 'unsupported_scheme' };

  try {
    if (typeof (MediaLibrary as any).requestPermissionsAsync === 'function') {
      const permission: any = await (MediaLibrary as any).requestPermissionsAsync();
      if (!permission?.granted) return { ok: false, reason: 'copy_failed' };
    }

    const info: any = await (MediaLibrary as any).getAssetInfoAsync(assetId);
    const localUri = info?.localUri;
    if (typeof localUri === 'string' && localUri.startsWith('file://')) {
      return { ok: true, uri: localUri, didCopy: false };
    }
    return { ok: false, reason: 'copy_failed' };
  } catch {
    return { ok: false, reason: 'copy_failed' };
  }
}

