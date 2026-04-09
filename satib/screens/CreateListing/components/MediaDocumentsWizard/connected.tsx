import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo, useState } from 'react';
import { useWindowDimensions } from 'react-native';

import type { LocalMediaItemId, ListingWizardMediaMeta } from '@/features/listing-wizard';
import { useMediaPicker } from '@/hooks/useMediaPicker';
import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';

import { createMediaDocumentsWizardStyles } from './styles';
import { MediaDocumentsWizardView } from './screen';
import type {
  MediaDocumentsWizardProps,
  MediaDocumentsWizardSourceKind,
  MediaDocumentsWizardSourceModalVm,
  MediaDocumentsWizardPhotoGridItemVm,
  MediaDocumentsWizardVideoListItemVm,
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
    [gridItemWidth, theme.colors],
  );

  const [sourceModal, setSourceModal] = useState<MediaDocumentsWizardSourceModalVm>({
    visible: false,
    kind: 'photo',
  });

  const { isPicking, pickPhotosFromGallery, takePhotoFromCamera, pickVideoFromGallery, takeVideoFromCamera } =
    useMediaPicker({
      // Photos: multi-select in gallery (when supported by platform).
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
    // Product: single video only.
    const uri = picked.uris[0];
    if (!uri) return;
    const meta = picked.metaByUri[uri];
    if (!uri || !meta) return;
    onAddVideo(uri, meta);
  }, [onAddVideo, onCloseSourceModal, pickVideoFromGallery]);

  const onPickVideoCamera = useCallback(async () => {
    onCloseSourceModal();
    const picked = await takeVideoFromCamera();
    if (!picked) return;
    // Product: single video only.
    const uri = picked.uris[0];
    if (!uri) return;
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

  const photoGridItems = useMemo<MediaDocumentsWizardPhotoGridItemVm[]>(() => {
    const tileItems: MediaDocumentsWizardPhotoGridItemVm[] = photoTiles.map((tile) => ({ kind: 'tile', tile }));
    return [...tileItems, { kind: 'add' }];
  }, [photoTiles]);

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

  const videoListItems = useMemo<MediaDocumentsWizardVideoListItemVm[]>(() => {
    const rowItems: MediaDocumentsWizardVideoListItemVm[] = videoRows.map((row) => ({ kind: 'row', row }));
    return [...rowItems, { kind: 'add' }];
  }, [videoRows]);

  return (
    <MediaDocumentsWizardView
      styles={styles}
      copy={copy}
      isPicking={isPicking}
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

