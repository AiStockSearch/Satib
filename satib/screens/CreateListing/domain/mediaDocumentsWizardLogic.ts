import type { LocalMediaItemId, ListingWizardDraft, ListingWizardMediaMeta } from '@/features/listing-wizard';
import type { MediaPolicyMessageKey } from './mediaPolicy';

export type MediaDocumentsWizardPhotoTileVm = {
  id: LocalMediaItemId;
  index: number;
  uri: string;
  accessibilityLabel: string;
};

export type MediaDocumentsWizardPhotoGridItemVm =
  | { kind: 'tile'; tile: MediaDocumentsWizardPhotoTileVm }
  | { kind: 'add' };

export type MediaDocumentsWizardVideoRowVm = {
  id: LocalMediaItemId;
  index: number;
  label: string;
};

export type MediaDocumentsWizardVideoListItemVm =
  | { kind: 'row'; row: MediaDocumentsWizardVideoRowVm }
  | { kind: 'add' };

export type PickedMediaPayload = {
  uris: string[];
  metaByUri: Record<string, ListingWizardMediaMeta>;
};

export type SingleVideoPickDecision =
  | { nextAction: 'skip'; errorKey: 'missing_payload' | 'missing_uri' | 'missing_meta' }
  | { nextAction: 'apply'; uri: string; meta: ListingWizardMediaMeta };

export type VideoAddRejectReason = 'video_not_allowed' | 'video_limit_reached' | 'video_too_long';

type VideoPolicyMessagesLike = {
  videoNotAllowedForCategory: MediaPolicyMessageKey;
  videoTooLong: MediaPolicyMessageKey;
  videoLimitReached: MediaPolicyMessageKey;
};

type MediaDocumentsWizardLogicContext = {
  photoIds: LocalMediaItemId[];
  videoIds: LocalMediaItemId[];
  mediaById: ListingWizardDraft['mediaById'];
  videoEnabled: boolean;
  videoMaxCount: number;
  formatPhotoLabel: (index: number) => string;
  formatVideoLabel: (index: number, seconds: number | null) => string;
};

export class MediaDocumentsWizardLogic {
  constructor(private readonly context: MediaDocumentsWizardLogicContext) {}

  isVideoSectionVisible(): boolean {
    return this.context.videoEnabled || this.buildVideoRows().length > 0;
  }

  isVideoAddEnabled(): boolean {
    return this.context.videoEnabled;
  }

  buildPhotoTiles(): MediaDocumentsWizardPhotoTileVm[] {
    return this.context.photoIds
      .map((id, index) => {
        const uri = this.context.mediaById[id]?.localUri;
        if (!uri) return null;
        return {
          id,
          index,
          uri,
          accessibilityLabel: this.context.formatPhotoLabel(index),
        };
      })
      .filter((x): x is MediaDocumentsWizardPhotoTileVm => Boolean(x));
  }

  buildPhotoGridItems(): MediaDocumentsWizardPhotoGridItemVm[] {
    const tileItems: MediaDocumentsWizardPhotoGridItemVm[] = this.buildPhotoTiles().map((tile) => ({ kind: 'tile', tile }));
    return [...tileItems, { kind: 'add' }];
  }

  buildVideoRows(): MediaDocumentsWizardVideoRowVm[] {
    return this.context.videoIds
      .map((id, index) => {
        const item = this.context.mediaById[id];
        if (!item) return null;
        const meta: ListingWizardMediaMeta | undefined = item.meta;
        const seconds = meta?.durationMs ? Math.round(meta.durationMs / 1000) : null;
        return {
          id,
          index,
          label: this.context.formatVideoLabel(index, seconds),
        };
      })
      .filter((x): x is MediaDocumentsWizardVideoRowVm => Boolean(x));
  }

  buildVideoListItems(): MediaDocumentsWizardVideoListItemVm[] {
    const rowItems: MediaDocumentsWizardVideoListItemVm[] = this.buildVideoRows().map((row) => ({ kind: 'row', row }));
    if (!this.context.videoEnabled) return rowItems;
    const canAddMoreVideos = rowItems.length < this.context.videoMaxCount;
    return canAddMoreVideos ? [...rowItems, { kind: 'add' }] : rowItems;
  }

  extractReorderedPhotoIds(items: Array<{ kind: 'tile'; tile: { id: LocalMediaItemId } } | { kind: 'add' }>): LocalMediaItemId[] {
    return items
      .map((item) => (item.kind === 'tile' ? item.tile.id : null))
      .filter((id): id is LocalMediaItemId => Boolean(id));
  }

  decideSingleVideoPick(picked: PickedMediaPayload | null): SingleVideoPickDecision {
    if (!picked) return { nextAction: 'skip', errorKey: 'missing_payload' };
    const uri = picked.uris[0];
    if (!uri) return { nextAction: 'skip', errorKey: 'missing_uri' };
    const meta = picked.metaByUri[uri];
    if (!meta) return { nextAction: 'skip', errorKey: 'missing_meta' };
    return { nextAction: 'apply', uri, meta };
  }

  resolveVideoPolicyMessageKey(reason: VideoAddRejectReason, messages: VideoPolicyMessagesLike): MediaPolicyMessageKey {
    if (reason === 'video_not_allowed') return messages.videoNotAllowedForCategory;
    if (reason === 'video_limit_reached') return messages.videoLimitReached;
    return messages.videoTooLong;
  }
}

export function createMediaDocumentsWizardLogic(context: MediaDocumentsWizardLogicContext): MediaDocumentsWizardLogic {
  return new MediaDocumentsWizardLogic(context);
}
