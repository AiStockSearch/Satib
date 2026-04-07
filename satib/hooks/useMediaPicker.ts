import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import type { ListingWizardMediaKind, ListingWizardMediaMeta } from '@/features/listing-wizard';

export type PickedMedia = {
  kind: ListingWizardMediaKind;
  uris: string[];
  metaByUri: Record<string, ListingWizardMediaMeta>;
};

export type UseMediaPickerOptions = {
  /** Для фото: true → multi-select в галерее (если поддерживается платформой). */
  allowsMultipleSelection?: boolean;
  /** Для фото: качество 0..1 (expo-image-picker). */
  imageQuality?: number;
  /** Для видео: лимит длительности (сек). */
  maxVideoDurationSec?: number;
  /** Для видео: попытаться сжать до max bytes (best-effort). */
  maxVideoSizeBytes?: number;
  /** Пауза после picker для сглаживания перехода модалки. */
  postPickDelayMs?: number;
};

function delay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function getExpoImagePickerModule() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    return require('expo-image-picker') as any;
  } catch {
    return null;
  }
}

function getVideoCompressorModule() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    return require('react-native-compressor') as any;
  } catch {
    return null;
  }
}

function buildMeta(params: {
  kind: ListingWizardMediaKind;
  uri: string;
  asset: any;
}): ListingWizardMediaMeta {
  const { kind, uri, asset } = params;
  const assetId = typeof asset?.assetId === 'string' ? asset.assetId : undefined;
  const width = typeof asset?.width === 'number' ? asset.width : undefined;
  const height = typeof asset?.height === 'number' ? asset.height : undefined;
  const sizeBytes = typeof asset?.fileSize === 'number' ? asset.fileSize : undefined;
  const mimeType = typeof asset?.mimeType === 'string' ? asset.mimeType : undefined;
  const durationMs = kind === 'video' && typeof asset?.duration === 'number' ? Math.round(asset.duration) : undefined;

  return {
    kind,
    uri,
    assetId,
    width,
    height,
    sizeBytes,
    mimeType,
    durationMs,
  };
}

async function compressVideoIfNeeded(params: {
  uri: string;
  maxVideoSizeBytes: number | undefined;
}): Promise<string> {
  const { uri, maxVideoSizeBytes } = params;
  if (!maxVideoSizeBytes) return uri;

  const mod = getVideoCompressorModule();
  const Video = mod?.Video;
  if (!Video || typeof Video.compress !== 'function') return uri;

  try {
    // API differs between versions; keep a permissive best-effort call.
    // Prefer "auto" compression and return output URI on success.
    const out: unknown = await Video.compress(uri, { compressionMethod: 'auto' });
    if (typeof out === 'string' && out.length > 0) return out;
    return uri;
  } catch {
    return uri;
  }
}

export function useMediaPicker(options?: UseMediaPickerOptions) {
  const {
    allowsMultipleSelection = true,
    imageQuality = 0.8,
    maxVideoDurationSec = 67,
    maxVideoSizeBytes,
    postPickDelayMs = 0,
  } = options ?? {};

  const [isPicking, setIsPicking] = useState(false);
  const isPickingRef = useRef(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const begin = useCallback(() => {
    if (isPickingRef.current) return false;
    isPickingRef.current = true;
    setIsPicking(true);
    return true;
  }, []);

  const end = useCallback(async () => {
    if (postPickDelayMs > 0) await delay(postPickDelayMs);
    if (!isMountedRef.current) return;
    isPickingRef.current = false;
    setIsPicking(false);
  }, [postPickDelayMs]);

  const pickPhotosFromGallery = useCallback(async (): Promise<PickedMedia | null> => {
    if (!begin()) return null;
    try {
      const ImagePicker = getExpoImagePickerModule();
      if (!ImagePicker) return null;

      if (typeof ImagePicker.requestMediaLibraryPermissionsAsync === 'function') {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission?.granted) return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions?.Images ?? 'Images',
        allowsEditing: false,
        quality: imageQuality,
        allowsMultipleSelection,
        orderedSelection: true,
        selectionLimit: 0,
      });

      if (result?.canceled) return null;
      const assets: any[] = Array.isArray(result?.assets) ? result.assets : [];
      const uris = assets.map((a) => a?.uri).filter((u) => typeof u === 'string' && u.length > 0);
      if (uris.length === 0) return null;

      const metaByUri: Record<string, ListingWizardMediaMeta> = {};
      assets.forEach((a) => {
        const uri = a?.uri;
        if (typeof uri !== 'string' || uri.length === 0) return;
        metaByUri[uri] = buildMeta({ kind: 'photo', uri, asset: a });
      });

      return { kind: 'photo', uris, metaByUri };
    } catch {
      return null;
    } finally {
      await end();
    }
  }, [allowsMultipleSelection, begin, end, imageQuality]);

  const takePhotoFromCamera = useCallback(async (): Promise<PickedMedia | null> => {
    if (!begin()) return null;
    try {
      const ImagePicker = getExpoImagePickerModule();
      if (!ImagePicker) return null;

      if (typeof ImagePicker.requestCameraPermissionsAsync === 'function') {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission?.granted) return null;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: false,
        quality: imageQuality,
      });

      if (result?.canceled) return null;
      const asset = result?.assets?.[0];
      const uri = asset?.uri;
      if (typeof uri !== 'string' || uri.length === 0) return null;

      return {
        kind: 'photo',
        uris: [uri],
        metaByUri: { [uri]: buildMeta({ kind: 'photo', uri, asset }) },
      };
    } catch {
      return null;
    } finally {
      await end();
    }
  }, [begin, end, imageQuality]);

  const pickVideoFromGallery = useCallback(async (): Promise<PickedMedia | null> => {
    if (!begin()) return null;
    try {
      const ImagePicker = getExpoImagePickerModule();
      if (!ImagePicker) return null;

      if (typeof ImagePicker.requestMediaLibraryPermissionsAsync === 'function') {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission?.granted) return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions?.Videos ?? 'Videos',
        allowsEditing: false,
        videoMaxDuration: maxVideoDurationSec,
        quality: 1,
        allowsMultipleSelection: false,
      });

      if (result?.canceled) return null;
      const asset = result?.assets?.[0];
      const uri = asset?.uri;
      if (typeof uri !== 'string' || uri.length === 0) return null;

      const compressedUri = await compressVideoIfNeeded({ uri, maxVideoSizeBytes });
      const metaByUri: Record<string, ListingWizardMediaMeta> = {};
      metaByUri[compressedUri] = buildMeta({ kind: 'video', uri: compressedUri, asset });

      return { kind: 'video', uris: [compressedUri], metaByUri };
    } catch {
      return null;
    } finally {
      await end();
    }
  }, [begin, end, maxVideoDurationSec, maxVideoSizeBytes]);

  const takeVideoFromCamera = useCallback(async (): Promise<PickedMedia | null> => {
    if (!begin()) return null;
    try {
      const ImagePicker = getExpoImagePickerModule();
      if (!ImagePicker) return null;

      if (typeof ImagePicker.requestCameraPermissionsAsync === 'function') {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission?.granted) return null;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: false,
        mediaTypes: ImagePicker.MediaTypeOptions?.Videos ?? 'Videos',
        videoMaxDuration: maxVideoDurationSec,
        quality: 1,
      });

      if (result?.canceled) return null;
      const asset = result?.assets?.[0];
      const uri = asset?.uri;
      if (typeof uri !== 'string' || uri.length === 0) return null;

      const compressedUri = await compressVideoIfNeeded({ uri, maxVideoSizeBytes });
      const metaByUri: Record<string, ListingWizardMediaMeta> = {};
      metaByUri[compressedUri] = buildMeta({ kind: 'video', uri: compressedUri, asset });
      return { kind: 'video', uris: [compressedUri], metaByUri };
    } catch {
      return null;
    } finally {
      await end();
    }
  }, [begin, end, maxVideoDurationSec, maxVideoSizeBytes]);

  return useMemo(
    () => ({
      isPicking,
      pickPhotosFromGallery,
      takePhotoFromCamera,
      pickVideoFromGallery,
      takeVideoFromCamera,
    }),
    [isPicking, pickPhotosFromGallery, pickVideoFromGallery, takePhotoFromCamera, takeVideoFromCamera],
  );
}

