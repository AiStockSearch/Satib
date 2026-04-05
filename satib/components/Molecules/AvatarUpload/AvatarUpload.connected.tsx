import React, { memo, useMemo } from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';

import { buildAvatarUploadOverlaySvg } from './AvatarUpload.constants';
import { useAvatarUpload } from './AvatarUpload.hook';
import type { AvatarUploadProps } from './AvatarUpload.types';
import { AvatarUploadView } from './AvatarUpload.view';

export const AvatarUploadConnected = memo(function AvatarUploadConnected({
  size = s(64),
  initialUri = null,
  testID = 'settings-avatar-upload',
  onUriChange,
}: AvatarUploadProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const { bg, ring, overlayBg, overlaySvgXml } = useMemo(
    () => ({
      bg: colors.avatarUploadSlotBg,
      ring: colors.advertisementCardActionGlyph,
      overlayBg: colors.avatarUploadOverlayWash,
      overlaySvgXml: buildAvatarUploadOverlaySvg({
        circleFill: colors.avatarUploadOverlayCircle,
        circleStroke: colors.avatarUploadOverlayCircleStroke,
        innerFill: colors.avatarUploadOverlayIcon,
      }),
    }),
    [
      colors.avatarUploadOverlayCircle,
      colors.avatarUploadOverlayCircleStroke,
      colors.avatarUploadOverlayIcon,
      colors.avatarUploadOverlayWash,
      colors.avatarUploadRing,
      colors.avatarUploadSlotBg,
    ]
  );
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
      overlaySvgXml={overlaySvgXml}
      onPressOverlay={onPressOverlay}
      onCloseSourceModal={onCloseSourceModal}
      onPickFromCamera={onPickFromCamera}
      onPickFromGallery={onPickFromGallery}
    />
  );
});
