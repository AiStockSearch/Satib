import React, { memo } from 'react';
import { useMemo } from 'react';

import { useColorScheme } from '@/components/useColorScheme';
import { s } from '@/utils/scale';

import { getAvatarUploadColors } from './AvatarUpload.colors';
import { AVATAR_UPLOAD_OVERLAY_SVG } from './AvatarUpload.constants';
import { useAvatarUpload } from './AvatarUpload.hook';
import type { AvatarUploadProps } from './AvatarUpload.types';
import { AvatarUploadView } from './AvatarUpload.view';

export const AvatarUploadConnected = memo(function AvatarUploadConnected({
  size = s(64),
  initialUri = null,
  testID = 'settings-avatar-upload',
  onUriChange,
}: AvatarUploadProps) {
  const scheme = useColorScheme();
  const { bg, ring, overlayBg } = useMemo(() => getAvatarUploadColors(scheme), [scheme]);
  const { uri, isPicking, isSourceModalVisible, onPressOverlay, onCloseSourceModal, onPickFromCamera, onPickFromGallery } =
    useAvatarUpload({ initialUri, onUriChange });

  return (
    <AvatarUploadView
      size={size}
      uri={uri}
      isPicking={isPicking}
      isSourceModalVisible={isSourceModalVisible}
      testID={testID}
      overlayBg={overlayBg}
      bg={bg}
      ring={ring}
      overlaySvgXml={AVATAR_UPLOAD_OVERLAY_SVG}
      onPressOverlay={onPressOverlay}
      onCloseSourceModal={onCloseSourceModal}
      onPickFromCamera={onPickFromCamera}
      onPickFromGallery={onPickFromGallery}
    />
  );
});

