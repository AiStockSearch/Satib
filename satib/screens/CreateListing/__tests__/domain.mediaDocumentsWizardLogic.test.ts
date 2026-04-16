import type { ListingWizardDraft } from '@/features/listing-wizard';

import { createMediaDocumentsWizardLogic } from '../domain/mediaDocumentsWizardLogic';

describe('mediaDocumentsWizardLogic', () => {
  const baseMediaById: ListingWizardDraft['mediaById'] = {
    'photo:1': { id: 'photo:1', kind: 'photo', localUri: 'file://p1.jpg' },
    'video:1': {
      id: 'video:1',
      kind: 'video',
      localUri: 'file://v1.mp4',
      meta: { kind: 'video', uri: 'file://v1.mp4', durationMs: 12000 },
    },
  };

  function makeLogic(override?: Partial<Parameters<typeof createMediaDocumentsWizardLogic>[0]>) {
    return createMediaDocumentsWizardLogic({
      photoIds: ['photo:1'],
      videoIds: ['video:1'],
      mediaById: baseMediaById,
      videoEnabled: true,
      videoMaxCount: 1,
      formatPhotoLabel: (index) => `Фото ${index + 1}`,
      formatVideoLabel: (index, seconds) => (seconds ? `Видео ${index + 1} · ${seconds} сек` : `Видео ${index + 1}`),
      ...override,
    });
  }

  it('builds photo grid items with terminal add tile', () => {
    const logic = makeLogic();
    const items = logic.buildPhotoGridItems();
    expect(items).toHaveLength(2);
    expect(items[0]).toMatchObject({ kind: 'tile', tile: { id: 'photo:1', accessibilityLabel: 'Фото 1' } });
    expect(items[1]).toEqual({ kind: 'add' });
  });

  it('builds video list and hides add tile when limit reached', () => {
    const logic = makeLogic({ videoMaxCount: 1 });
    const items = logic.buildVideoListItems();
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ kind: 'row', row: { id: 'video:1', label: 'Видео 1 · 12 сек' } });
  });

  it('hides add tile when video is disabled but keeps existing rows visible', () => {
    const logic = makeLogic({ videoEnabled: false });
    expect(logic.isVideoSectionVisible()).toBe(true);
    expect(logic.isVideoAddEnabled()).toBe(false);
    expect(logic.buildVideoListItems()).toEqual([{ kind: 'row', row: { id: 'video:1', index: 0, label: 'Видео 1 · 12 сек' } }]);
  });

  it('hides video section when disabled and there are no existing videos', () => {
    const logic = makeLogic({ videoEnabled: false, videoIds: [] });
    expect(logic.isVideoSectionVisible()).toBe(false);
    expect(logic.buildVideoListItems()).toEqual([]);
  });

  it('extracts reordered photo ids without add placeholder', () => {
    const logic = makeLogic();
    const ids = logic.extractReorderedPhotoIds([
      { kind: 'add' },
      { kind: 'tile', tile: { id: 'photo:1' } },
      { kind: 'tile', tile: { id: 'photo:2' } },
    ]);
    expect(ids).toEqual(['photo:1', 'photo:2']);
  });

  it('decides single video pick outcome with structured error keys', () => {
    const logic = makeLogic();

    expect(logic.decideSingleVideoPick(null)).toEqual({ nextAction: 'skip', errorKey: 'missing_payload' });
    expect(logic.decideSingleVideoPick({ uris: [], metaByUri: {} })).toEqual({
      nextAction: 'skip',
      errorKey: 'missing_uri',
    });
    expect(logic.decideSingleVideoPick({ uris: ['file://x.mp4'], metaByUri: {} })).toEqual({
      nextAction: 'skip',
      errorKey: 'missing_meta',
    });

    expect(
      logic.decideSingleVideoPick({
        uris: ['file://x.mp4'],
        metaByUri: { 'file://x.mp4': { kind: 'video', uri: 'file://x.mp4', durationMs: 3000 } },
      }),
    ).toEqual({
      nextAction: 'apply',
      uri: 'file://x.mp4',
      meta: { kind: 'video', uri: 'file://x.mp4', durationMs: 3000 },
    });
  });

  it('maps reject reasons to media-policy message keys', () => {
    const logic = makeLogic();
    const messages = {
      videoNotAllowedForCategory: 'listing.media.video_not_allowed_for_category',
      videoLimitReached: 'listing.media.video_limit_reached',
      videoTooLong: 'listing.media.video_too_long',
    } as const;

    expect(logic.resolveVideoPolicyMessageKey('video_not_allowed', messages)).toBe(
      'listing.media.video_not_allowed_for_category',
    );
    expect(logic.resolveVideoPolicyMessageKey('video_limit_reached', messages)).toBe(
      'listing.media.video_limit_reached',
    );
    expect(logic.resolveVideoPolicyMessageKey('video_too_long', messages)).toBe('listing.media.video_too_long');
  });
});
