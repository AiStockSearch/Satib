import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type UseImagePickerOptions = {
  allowsEditing?: boolean;
  aspect?: [number, number];
  quality?: number;
  postPickDelayMs?: number;
};

export type PickedImageAsset = {
  uri: string;
  assetId?: string;
  mimeType?: string;
  width?: number;
  height?: number;
  sizeBytes?: number;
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

export const useImagePicker = (options?: UseImagePickerOptions) => {
  const {
    allowsEditing = true,
    aspect = [1, 1],
    quality = 0.8,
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

  const pickFromGallery = useCallback(async (): Promise<PickedImageAsset | null> => {
    if (isPickingRef.current) return null;
    isPickingRef.current = true;
    setIsPicking(true);

    try {
      const ImagePicker = getExpoImagePickerModule();
      if (!ImagePicker) return null;

      if (typeof ImagePicker.requestMediaLibraryPermissionsAsync === 'function') {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission?.granted) return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions?.Images ?? 'Images',
        allowsEditing,
        aspect,
        quality,
      });

      if (result?.canceled) return null;
      const a = result?.assets?.[0];
      const uri = a?.uri;
      if (typeof uri !== 'string' || uri.length === 0) return null;
      return {
        uri,
        assetId: typeof a?.assetId === 'string' ? a.assetId : undefined,
        mimeType: typeof a?.mimeType === 'string' ? a.mimeType : undefined,
        width: typeof a?.width === 'number' ? a.width : undefined,
        height: typeof a?.height === 'number' ? a.height : undefined,
        sizeBytes: typeof a?.fileSize === 'number' ? a.fileSize : undefined,
      };
    } catch {
      return null;
    } finally {
      if (postPickDelayMs > 0) await delay(postPickDelayMs);
      if (isMountedRef.current) {
        isPickingRef.current = false;
        setIsPicking(false);
      }
    }
  }, [allowsEditing, aspect, postPickDelayMs, quality]);

  const takeFromCamera = useCallback(async (): Promise<PickedImageAsset | null> => {
    if (isPickingRef.current) return null;
    isPickingRef.current = true;
    setIsPicking(true);

    try {
      const ImagePicker = getExpoImagePickerModule();
      if (!ImagePicker) return null;

      if (typeof ImagePicker.requestCameraPermissionsAsync === 'function') {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission?.granted) return null;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing,
        aspect,
        quality,
      });

      if (result?.canceled) return null;
      const a = result?.assets?.[0];
      const uri = a?.uri;
      if (typeof uri !== 'string' || uri.length === 0) return null;
      return {
        uri,
        assetId: typeof a?.assetId === 'string' ? a.assetId : undefined,
        mimeType: typeof a?.mimeType === 'string' ? a.mimeType : undefined,
        width: typeof a?.width === 'number' ? a.width : undefined,
        height: typeof a?.height === 'number' ? a.height : undefined,
        sizeBytes: typeof a?.fileSize === 'number' ? a.fileSize : undefined,
      };
    } catch {
      return null;
    } finally {
      if (postPickDelayMs > 0) await delay(postPickDelayMs);
      if (isMountedRef.current) {
        isPickingRef.current = false;
        setIsPicking(false);
      }
    }
  }, [allowsEditing, aspect, postPickDelayMs, quality]);

  return useMemo(
    () => ({
      isPicking,
      pickFromGallery,
      takeFromCamera,
    }),
    [isPicking, pickFromGallery, takeFromCamera]
  );
};

