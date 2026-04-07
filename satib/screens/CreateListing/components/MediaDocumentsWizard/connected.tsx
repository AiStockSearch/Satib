import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo, useState } from 'react';

import type { LocalMediaItemId, ListingWizardMediaMeta } from '@/features/listing-wizard';
import { useMediaPicker } from '@/hooks/useMediaPicker';
import type { AppRestyleTheme } from '@/theme';

import { createMediaDocumentsWizardStyles } from './styles';
import { MediaDocumentsWizardView } from './screen';
import type {
  MediaDocumentsWizardProps,
  MediaDocumentsWizardSourceKind,
  MediaDocumentsWizardSourceModalVm,
} from './types';

export const MediaDocumentsWizard = memo(function MediaDocumentsWizard({
  photoIds,
  videoIds,
  mediaById,
  onAddPhotos,
  onRemovePhotoAt,
  onReorderPhotos,
  onAddVideo,
  onRemoveVideoAt,
  copy,
}: MediaDocumentsWizardProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createMediaDocumentsWizardStyles(theme.colors), [theme.colors]);

  const [sourceModal, setSourceModal] = useState<MediaDocumentsWizardSourceModalVm>({
    visible: false,
    kind: 'photo',
  });

  const { isPicking, pickPhotosFromGallery, takePhotoFromCamera, pickVideoFromGallery, takeVideoFromCamera } =
    useMediaPicker({
      allowsMultipleSelection: true,
      maxVideoDurationSec: 67,
      // Max size is enforced best-effort via compressor when possible.
      // Until product provides explicit number we keep it undefined (no hard reject).
    });

  const onOpenSourceModal = useCallback(
    (kind: MediaDocumentsWizardSourceKind) => setSourceModal({ visible: true, kind }),
    [],
  );
  const onCloseSourceModal = useCallback(() => setSourceModal((s) => ({ ...s, visible: false })), []);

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
    onCloseSourceModal();
    const picked = await pickVideoFromGallery();
    if (!picked) return;
    const uri = picked.uris[0];
    const meta = picked.metaByUri[uri];
    if (!uri || !meta) return;
    onAddVideo(uri, meta);
  }, [onAddVideo, onCloseSourceModal, pickVideoFromGallery]);

  const onPickVideoCamera = useCallback(async () => {
    onCloseSourceModal();
    const picked = await takeVideoFromCamera();
    if (!picked) return;
    const uri = picked.uris[0];
    const meta = picked.metaByUri[uri];
    if (!uri || !meta) return;
    onAddVideo(uri, meta);
  }, [onAddVideo, onCloseSourceModal, takeVideoFromCamera]);

  const photoTiles = useMemo(() => {
    return photoIds
      .map((id, index) => {
        const uri = mediaById[id]?.localUri;
        if (!uri) return null;
        return {
          id,
          index,
          uri,
          accessibilityLabel: i18n._(t`Фото ${index + 1}`),
        };
      })
      .filter(Boolean) as Array<{ id: LocalMediaItemId; index: number; uri: string; accessibilityLabel: string }>;
  }, [i18n, mediaById, photoIds]);

  const videoRows = useMemo(() => {
    return videoIds
      .map((id, index) => {
        const item = mediaById[id];
        if (!item) return null;
        const meta: ListingWizardMediaMeta | undefined = item.meta;
        const seconds = meta?.durationMs ? Math.round(meta.durationMs / 1000) : null;
        const label = seconds ? i18n._(t`Видео ${index + 1} · ${seconds} сек`) : i18n._(t`Видео ${index + 1}`);
        return { id, index, label };
      })
      .filter(Boolean) as Array<{ id: LocalMediaItemId; index: number; label: string }>;
  }, [i18n, mediaById, videoIds]);

  return (
    <MediaDocumentsWizardView
      styles={styles}
      copy={copy}
      isPicking={isPicking}
      photoTiles={photoTiles}
      videoRows={videoRows}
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

