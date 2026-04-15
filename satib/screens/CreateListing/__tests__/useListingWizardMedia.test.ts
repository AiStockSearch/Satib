import { act, renderHook } from '@testing-library/react-native';

import {
  createLocalMediaItem,
  initialListingWizardDraft,
  type ListingWizardDraft,
  type ListingWizardMediaMeta,
} from '@/features/listing-wizard';

import { createMediaPolicy } from '../domain/mediaPolicy';
import { useListingWizardMedia } from '../hooks/useListingWizardMedia';

function buildDraftWithOneVideo(): ListingWizardDraft {
  const firstVideo = createLocalMediaItem({
    kind: 'video',
    localUri: 'file://video1.mp4',
    meta: {
      kind: 'video',
      uri: 'file://video1.mp4',
      durationMs: 30_000,
    },
  });

  return {
    ...initialListingWizardDraft,
    videoIds: [firstVideo.id],
    mediaById: {
      [firstVideo.id]: firstVideo,
    },
  };
}

describe('useListingWizardMedia onAddVideo policy guards', () => {
  it('rejects video when policy disables video capability', () => {
    const dispatch = jest.fn();
    const draft = initialListingWizardDraft;
    const mediaPolicy = createMediaPolicy({ categorySlug: 'electronics' });

    const { result } = renderHook(() => useListingWizardMedia({ draft, dispatch, mediaPolicy }));

    const addResult = result.current.onAddVideo('file://video1.mp4', {
      kind: 'video',
      uri: 'file://video1.mp4',
      durationMs: 30_000,
    });

    expect(addResult).toEqual({ ok: false, reason: 'video_not_allowed' });
    expect(dispatch).not.toHaveBeenCalled();
  });

  it('rejects adding second video when maxCount is reached', () => {
    const dispatch = jest.fn();
    const draft = buildDraftWithOneVideo();
    const mediaPolicy = createMediaPolicy({ categorySlug: 'auto' });

    const { result } = renderHook(() => useListingWizardMedia({ draft, dispatch, mediaPolicy }));

    const addResult = result.current.onAddVideo('file://video2.mp4', {
      kind: 'video',
      uri: 'file://video2.mp4',
      durationMs: 30_000,
    });

    expect(addResult).toEqual({ ok: false, reason: 'video_limit_reached' });
    expect(dispatch).not.toHaveBeenCalled();
  });

  it('rejects video when duration exceeds policy maxDurationSec', () => {
    const dispatch = jest.fn();
    const draft = initialListingWizardDraft;
    const mediaPolicy = createMediaPolicy({ categorySlug: 'auto' });

    const { result } = renderHook(() => useListingWizardMedia({ draft, dispatch, mediaPolicy }));

    const addResult = result.current.onAddVideo('file://video-too-long.mp4', {
      kind: 'video',
      uri: 'file://video-too-long.mp4',
      durationMs: 61_000,
    });

    expect(addResult).toEqual({ ok: false, reason: 'video_too_long' });
    expect(dispatch).not.toHaveBeenCalled();
  });

  it('adds video and returns ok result when policy allows it', () => {
    const dispatch = jest.fn();
    const draft = initialListingWizardDraft;
    const mediaPolicy = createMediaPolicy({ categorySlug: 'auto' });

    const { result } = renderHook(() => useListingWizardMedia({ draft, dispatch, mediaPolicy }));

    const meta: ListingWizardMediaMeta = {
      kind: 'video',
      uri: 'file://video-ok.mp4',
      durationMs: 60_000,
    };

    let addResult:
      | { ok: true }
      | {
          ok: false;
          reason: 'video_not_allowed' | 'video_limit_reached' | 'video_too_long';
        };

    act(() => {
      addResult = result.current.onAddVideo('file://video-ok.mp4', meta);
    });

    expect(addResult!).toEqual({ ok: true });
    expect(dispatch).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'DRAFT_ADD_MEDIA_ITEM',
        item: expect.objectContaining({
          kind: 'video',
          localUri: 'file://video-ok.mp4',
          meta,
        }),
      }),
    );
  });

  it('reorders photos with only valid unique ids', () => {
    const dispatch = jest.fn();
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      photoIds: ['photo:a', 'photo:b', 'photo:c'],
    };
    const mediaPolicy = createMediaPolicy({ categorySlug: 'auto' });

    const { result } = renderHook(() => useListingWizardMedia({ draft, dispatch, mediaPolicy }));

    act(() => {
      result.current.onReorderPhotos(['photo:c', 'photo:b', 'photo:b', 'photo:a', 'photo:unknown']);
    });

    expect(dispatch).toHaveBeenCalledWith({
      type: 'DRAFT_SET_PHOTO_IDS',
      ids: ['photo:c', 'photo:b', 'photo:a'],
    });
  });

  it('does not dispatch reorder when resulting ids are incomplete', () => {
    const dispatch = jest.fn();
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      photoIds: ['photo:a', 'photo:b', 'photo:c'],
    };
    const mediaPolicy = createMediaPolicy({ categorySlug: 'auto' });

    const { result } = renderHook(() => useListingWizardMedia({ draft, dispatch, mediaPolicy }));

    act(() => {
      result.current.onReorderPhotos(['photo:c', 'photo:b', 'photo:unknown']);
    });

    expect(dispatch).not.toHaveBeenCalled();
  });
});
