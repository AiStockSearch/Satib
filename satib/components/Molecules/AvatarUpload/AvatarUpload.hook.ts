import { useCallback, useMemo, useState } from 'react';

import { useImagePicker } from '@/hooks/useImagePicker';

type UseAvatarUploadParams = {
  initialUri: string | null;
  onUriChange?: (uri: string | null) => void;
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

  const onPickFromGallery = useCallback(async () => {
    setIsSourceModalVisible(false);
    const nextUri = await pickFromGallery();
    if (nextUri === null) return;
    setUri(nextUri);
    onUriChange?.(nextUri);
  }, [onUriChange, pickFromGallery]);

  const onPickFromCamera = useCallback(async () => {
    setIsSourceModalVisible(false);
    const nextUri = await takeFromCamera();
    if (nextUri === null) return;
    setUri(nextUri);
    onUriChange?.(nextUri);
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

