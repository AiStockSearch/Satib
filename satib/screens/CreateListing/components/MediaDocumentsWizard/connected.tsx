import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { memo, useCallback, useMemo, useState } from 'react';
import { useWindowDimensions } from 'react-native';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { uiLogWarn } from '@/core/logger';
import { useMediaPicker } from '@/hooks/useMediaPicker';
import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';
import { createMediaDocumentsWizardLogic } from '../../domain/mediaDocumentsWizardLogic';
import { resolveVideoPolicyToastMessage } from '../../domain/mediaPolicy';

import { createMediaDocumentsWizardStyles } from './styles';
import { MediaDocumentsWizardView } from './screen';
import type {
  MediaDocumentsWizardProps,
  MediaDocumentsWizardSourceKind,
  MediaDocumentsWizardSourceModalVm,
  MediaDocumentsWizardPhotoGridItemVm,
  MediaDocumentsWizardVideoListItemVm,
} from './types';

function isPickedMediaPayload(
  value: unknown
): value is { uris: string[]; metaByUri: Record<string, unknown> } {
  if (!value || typeof value !== 'object') return false;
  const payload = value as { uris?: unknown; metaByUri?: unknown };
  return (
    Array.isArray(payload.uris) &&
    payload.metaByUri != null &&
    typeof payload.metaByUri === 'object'
  );
}

export const MediaDocumentsWizard = memo(function MediaDocumentsWizard({
  photoIds,
  videoIds,
  mediaById,
  mediaPolicy,
  onAddPhotos,
  onRemovePhotoAt,
  onReorderPhotos,
  onAddVideo,
  onRemoveVideoAt,
  copy,
}: MediaDocumentsWizardProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const { width: windowWidth } = useWindowDimensions();
  const gridItemWidth = useMemo(() => {
    const horizontalPadding = s(16);
    const tileMargin = s(4);
    const columns = 3;
    const available = Math.max(0, windowWidth - horizontalPadding * 2 - tileMargin * 2 * columns);
    return Math.max(0, Math.floor(available / columns));
  }, [windowWidth]);

  const styles = useMemo(
    () => createMediaDocumentsWizardStyles(theme.colors, { gridItemWidth }),
    [gridItemWidth, theme.colors]
  );

  const [sourceModal, setSourceModal] = useState<MediaDocumentsWizardSourceModalVm>({
    visible: false,
    kind: 'photo',
  });
  const wizardLogic = useMemo(
    () =>
      createMediaDocumentsWizardLogic({
        photoIds,
        videoIds,
        mediaById,
        videoEnabled: mediaPolicy.capabilities.video.enabled,
        videoMaxCount: mediaPolicy.constraints.video.maxCount,
        formatPhotoLabel: (index) => i18n._(t`Фото ${index + 1}`),
        formatVideoLabel: (index, seconds) =>
          seconds ? i18n._(t`Видео ${index + 1} · ${seconds} сек`) : i18n._(t`Видео ${index + 1}`),
      }),
    [
      i18n,
      mediaById,
      mediaPolicy.capabilities.video.enabled,
      mediaPolicy.constraints.video.maxCount,
      photoIds,
      videoIds,
    ]
  );
  const isVideoSectionVisible = wizardLogic.isVideoSectionVisible();
  const isVideoAddEnabled = wizardLogic.isVideoAddEnabled();
  const malformedVideoPickToastText = i18n._(t`Не удалось обработать выбранное видео`);

  const {
    isPicking,
    pickPhotosFromGallery,
    takePhotoFromCamera,
    pickVideoFromGallery,
    takeVideoFromCamera,
  } = useMediaPicker({
    // Photos: multi-select in gallery (when supported by platform).
    allowsMultipleSelection: true,
    maxVideoDurationSec: mediaPolicy.constraints.video.maxDurationSec,
    // Max size is enforced best-effort via compressor when possible.
    // Until product provides explicit number we keep it undefined (no hard reject).
  });

  const onOpenSourceModal = useCallback(
    (kind: MediaDocumentsWizardSourceKind) => setSourceModal({ visible: true, kind }),
    []
  );
  const onCloseSourceModal = useCallback(
    () => setSourceModal((s) => ({ ...s, visible: false })),
    []
  );

  const onPickPhotoGallery = useCallback(async () => {
    onCloseSourceModal();
    const picked = await pickPhotosFromGallery();
    if (!picked) return;
    onAddPhotos(picked.uris, picked.metaByUri);
  }, [onAddPhotos, onCloseSourceModal, pickPhotosFromGallery]);

  const onPickPhotoCamera = useCallback(async () => {
    onCloseSourceModal();
    const picked = await takePhotoFromCamera();
    if (!picked) return;
    onAddPhotos(picked.uris, picked.metaByUri);
  }, [onAddPhotos, onCloseSourceModal, takePhotoFromCamera]);

  const onPickVideoGallery = useCallback(async () => {
    if (!isVideoAddEnabled) return;
    onCloseSourceModal();
    const rawPicked = await pickVideoFromGallery();
    if (rawPicked == null) {
      return;
    }
    const picked = isPickedMediaPayload(rawPicked) ? rawPicked : null;
    const pickDecision = wizardLogic.decideSingleVideoPick(picked);
    if (pickDecision.nextAction !== 'apply') {
      uiLogWarn('listing.media.pick_video_payload_invalid', {
        source: 'gallery',
        reason: pickDecision.errorKey,
      });
      showBriefHintToast(malformedVideoPickToastText);
      return;
    }
    const result = onAddVideo(pickDecision.uri, pickDecision.meta);
    if (!result.ok) {
      const messageKey = wizardLogic.resolveVideoPolicyMessageKey(
        result.reason,
        mediaPolicy.messages
      );
      showBriefHintToast(
        resolveVideoPolicyToastMessage({
          messageKey,
          maxDurationSec: mediaPolicy.constraints.video.maxDurationSec,
          i18n,
        })
      );
    }
  }, [
    i18n,
    isVideoAddEnabled,
    malformedVideoPickToastText,
    mediaPolicy.constraints.video.maxDurationSec,
    mediaPolicy.messages,
    onAddVideo,
    onCloseSourceModal,
    pickVideoFromGallery,
    wizardLogic,
  ]);

  const onPickVideoCamera = useCallback(async () => {
    if (!isVideoAddEnabled) return;
    onCloseSourceModal();
    const rawPicked = await takeVideoFromCamera();
    if (rawPicked == null) {
      return;
    }
    const picked = isPickedMediaPayload(rawPicked) ? rawPicked : null;
    const pickDecision = wizardLogic.decideSingleVideoPick(picked);
    if (pickDecision.nextAction !== 'apply') {
      uiLogWarn('listing.media.pick_video_payload_invalid', {
        source: 'camera',
        reason: pickDecision.errorKey,
      });
      showBriefHintToast(malformedVideoPickToastText);
      return;
    }
    const result = onAddVideo(pickDecision.uri, pickDecision.meta);
    if (!result.ok) {
      const messageKey = wizardLogic.resolveVideoPolicyMessageKey(
        result.reason,
        mediaPolicy.messages
      );
      showBriefHintToast(
        resolveVideoPolicyToastMessage({
          messageKey,
          maxDurationSec: mediaPolicy.constraints.video.maxDurationSec,
          i18n,
        })
      );
    }
  }, [
    i18n,
    isVideoAddEnabled,
    malformedVideoPickToastText,
    mediaPolicy.constraints.video.maxDurationSec,
    mediaPolicy.messages,
    onAddVideo,
    onCloseSourceModal,
    takeVideoFromCamera,
    wizardLogic,
  ]);

  const photoGridItems = useMemo<MediaDocumentsWizardPhotoGridItemVm[]>(
    () => wizardLogic.buildPhotoGridItems(),
    [wizardLogic]
  );

  const videoListItems = useMemo<MediaDocumentsWizardVideoListItemVm[]>(
    () => wizardLogic.buildVideoListItems(),
    [wizardLogic]
  );

  return (
    <MediaDocumentsWizardView
      styles={styles}
      copy={copy}
      isPicking={isPicking}
      isVideoSectionVisible={isVideoSectionVisible}
      isVideoAddEnabled={isVideoAddEnabled}
      photoGridItems={photoGridItems}
      videoListItems={videoListItems}
      sourceModal={sourceModal}
      onOpenSourceModal={onOpenSourceModal}
      onCloseSourceModal={onCloseSourceModal}
      onRemovePhotoAt={onRemovePhotoAt}
      onReorderPhotos={onReorderPhotos}
      onRemoveVideoAt={onRemoveVideoAt}
      onPickPhotoCamera={onPickPhotoCamera}
      onPickPhotoGallery={onPickPhotoGallery}
      onPickVideoCamera={onPickVideoCamera}
      onPickVideoGallery={onPickVideoGallery}
    />
  );
});
