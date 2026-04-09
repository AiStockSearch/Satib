import { useCallback, useEffect, useMemo, useState } from 'react';

import { useImagePicker } from '@/hooks/useImagePicker';

type UseAvatarUploadParams = {
  initialUri: string | null;
  onUriChange?: (uri: string | null, meta?: { assetId?: string }) => void | Promise<void>;
};

export const useAvatarUpload = ({ initialUri, onUriChange }: UseAvatarUploadParams) => {
  const [uri, setUri] = useState<string | null>(initialUri);
  const [isSourceModalVisible, setIsSourceModalVisible] = useState(false);

  const pickerOptions = useMemo(
    () => ({
      allowsEditing: true,
      aspect: [1, 1] as [number, number],
      quality: 0.8,
      postPickDelayMs: 450,
    }),
    []
  );

  const { isPicking, pickFromGallery, takeFromCamera } = useImagePicker(pickerOptions);

  // Keep local state in sync with prop changes (e.g. after upload when parent replaces file:// with https://).
  useEffect(() => {
    if (isPicking) return;
    setUri(initialUri);
  }, [initialUri, isPicking]);

  const onPickFromGallery = useCallback(async () => {
    setIsSourceModalVisible(false);
    const picked = await pickFromGallery();
    if (picked === null) return;
    setUri(picked.uri);
    await onUriChange?.(picked.uri, { assetId: picked.assetId });
  }, [onUriChange, pickFromGallery]);

  const onPickFromCamera = useCallback(async () => {
    setIsSourceModalVisible(false);
    const picked = await takeFromCamera();
    if (picked === null) return;
    setUri(picked.uri);
    await onUriChange?.(picked.uri, { assetId: picked.assetId });
  }, [onUriChange, takeFromCamera]);

  const onPressOverlay = useCallback(() => {
    if (isPicking) return;
    setIsSourceModalVisible(true);
  }, [isPicking]);

  const onCloseSourceModal = useCallback(() => {
    setIsSourceModalVisible(false);
  }, []);

  return {
    uri,
    isPicking,
    isSourceModalVisible,
    onPressOverlay,
    onCloseSourceModal,
    onPickFromCamera,
    onPickFromGallery,
  };
};

