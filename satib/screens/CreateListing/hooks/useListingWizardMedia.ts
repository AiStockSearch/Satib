import { useCallback, useMemo } from 'react';

import {
  createLocalMediaItem,
  type ListingWizardAction,
  type ListingWizardDraft,
  type ListingWizardMediaMeta,
  type LocalMediaItem,
  type LocalMediaItemId,
} from '@/features/listing-wizard';

export type ListingWizardMediaHandlers = {
  onAddPhotos: (uris: string[], metaByUri: Record<string, ListingWizardMediaMeta>) => void;
  onRemovePhotoAt: (index: number) => void;
  onReorderPhotos: (ids: LocalMediaItemId[]) => void;
  onAddVideo: (uri: string, meta: ListingWizardMediaMeta) => void;
  onRemoveVideoAt: (index: number) => void;
};

export function useListingWizardMedia(params: {
  draft: ListingWizardDraft;
  dispatch: React.Dispatch<ListingWizardAction>;
}): { photoIds: LocalMediaItemId[]; videoIds: LocalMediaItemId[]; mediaById: ListingWizardDraft['mediaById'] } & ListingWizardMediaHandlers {
  const { draft, dispatch } = params;

  const onAddPhotos = useCallback(
    (uris: string[], metaByUri: Record<string, ListingWizardMediaMeta>) => {
      const items: LocalMediaItem[] = uris
        .map((uri) => {
          const meta = metaByUri[uri];
          if (!meta) return null;
          return createLocalMediaItem({ kind: 'photo', localUri: uri, meta });
        })
        .filter((x): x is LocalMediaItem => Boolean(x));
      if (items.length > 0) dispatch({ type: 'DRAFT_ADD_MEDIA_ITEMS', items });
    },
    [dispatch],
  );

  const onRemovePhotoAt = useCallback(
    (index: number) => {
      const id = draft.photoIds[index];
      if (id) dispatch({ type: 'DRAFT_REMOVE_PHOTO_ID', id });
    },
    [dispatch, draft.photoIds],
  );

  const onReorderPhotos = useCallback((ids: LocalMediaItemId[]) => dispatch({ type: 'DRAFT_SET_PHOTO_IDS', ids }), [dispatch]);

  const onAddVideo = useCallback(
    (uri: string, meta: ListingWizardMediaMeta) => {
      dispatch({ type: 'DRAFT_ADD_MEDIA_ITEM', item: createLocalMediaItem({ kind: 'video', localUri: uri, meta }) });
    },
    [dispatch],
  );

  const onRemoveVideoAt = useCallback(
    (index: number) => {
      const id = draft.videoIds[index];
      if (id) dispatch({ type: 'DRAFT_REMOVE_VIDEO_ID', id });
    },
    [dispatch, draft.videoIds],
  );

  return useMemo(
    () => ({
      photoIds: draft.photoIds,
      videoIds: draft.videoIds,
      mediaById: draft.mediaById,
      onAddPhotos,
      onRemovePhotoAt,
      onReorderPhotos,
      onAddVideo,
      onRemoveVideoAt,
    }),
    [draft.mediaById, draft.photoIds, draft.videoIds, onAddPhotos, onAddVideo, onRemovePhotoAt, onRemoveVideoAt, onReorderPhotos],
  );
}

