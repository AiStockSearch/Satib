import { useCallback, useMemo } from 'react';

import {
  createLocalMediaItem,
  type ListingWizardAction,
  type ListingWizardDraft,
  type ListingWizardMediaMeta,
  type LocalMediaItem,
  type LocalMediaItemId,
} from '@/features/listing-wizard';
import type { MediaPolicy } from '../domain/mediaPolicy';

export type AddVideoResult =
  | { ok: true }
  | { ok: false; reason: 'video_not_allowed' | 'video_limit_reached' | 'video_too_long' };

export type ListingWizardMediaHandlers = {
  onAddPhotos: (uris: string[], metaByUri: Record<string, ListingWizardMediaMeta>) => void;
  onRemovePhotoAt: (index: number) => void;
  onReorderPhotos: (ids: LocalMediaItemId[]) => void;
  onAddVideo: (uri: string, meta: ListingWizardMediaMeta) => AddVideoResult;
  onRemoveVideoAt: (index: number) => void;
};

export function useListingWizardMedia(params: {
  draft: ListingWizardDraft;
  dispatch: React.Dispatch<ListingWizardAction>;
  mediaPolicy: MediaPolicy;
}): { photoIds: LocalMediaItemId[]; videoIds: LocalMediaItemId[]; mediaById: ListingWizardDraft['mediaById'] } & ListingWizardMediaHandlers {
  const { draft, dispatch, mediaPolicy } = params;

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

  const onReorderPhotos = useCallback(
    (ids: LocalMediaItemId[]) => {
      const validIds = new Set(draft.photoIds);
      const nextIds: LocalMediaItemId[] = [];

      for (const id of ids) {
        if (!validIds.has(id)) continue;
        if (nextIds.includes(id)) continue;
        nextIds.push(id);
      }

      if (nextIds.length === draft.photoIds.length) {
        dispatch({ type: 'DRAFT_SET_PHOTO_IDS', ids: nextIds });
      }
    },
    [dispatch, draft.photoIds],
  );

  const onAddVideo = useCallback(
    (uri: string, meta: ListingWizardMediaMeta) => {
      if (!mediaPolicy.capabilities.video.enabled) {
        return { ok: false, reason: 'video_not_allowed' } as const;
      }

      if (draft.videoIds.length >= mediaPolicy.constraints.video.maxCount) {
        return { ok: false, reason: 'video_limit_reached' } as const;
      }

      const durationMs = meta.durationMs ?? 0;
      const durationSec = Math.ceil(durationMs / 1000);
      if (durationSec > mediaPolicy.constraints.video.maxDurationSec) {
        return { ok: false, reason: 'video_too_long' } as const;
      }

      dispatch({ type: 'DRAFT_ADD_MEDIA_ITEM', item: createLocalMediaItem({ kind: 'video', localUri: uri, meta }) });
      return { ok: true } as const;
    },
    [dispatch, draft.videoIds.length, mediaPolicy.capabilities.video.enabled, mediaPolicy.constraints.video.maxCount, mediaPolicy.constraints.video.maxDurationSec],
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

