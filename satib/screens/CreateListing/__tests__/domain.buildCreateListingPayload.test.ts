import { initialListingWizardDraft, type ListingWizardDraft, type LocalMediaItemId } from '@/features/listing-wizard';

import { buildCreateListingPayload } from '../domain/build-create-payload/buildCreateListingPayload';
import { createMediaPolicy } from '../domain/mediaPolicy';

describe('buildCreateListingPayload', () => {
  it('maps uploaded refs and preserves media order; cover = first photo', () => {
    const photo1: LocalMediaItemId = 'photo:p1';
    const photo2: LocalMediaItemId = 'photo:p2';
    const video1: LocalMediaItemId = 'video:v1';

    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: 'T',
      categoryId: 'cat',
      subcategoryId: 'sub',
      location: { latitude: 1, longitude: 2, addressLabel: 'addr' },
      description: 'desc',
      priceAmount: ' 100 ',
      photoIds: [photo2, photo1],
      videoIds: [video1],
      mediaById: {
        [photo1]: { id: photo1, kind: 'photo', localUri: 'file://p1', meta: { kind: 'photo', uri: 'file://p1' } },
        [photo2]: { id: photo2, kind: 'photo', localUri: 'file://p2', meta: { kind: 'photo', uri: 'file://p2' } },
        [video1]: { id: video1, kind: 'video', localUri: 'file://v1', meta: { kind: 'video', uri: 'file://v1' } },
      },
    };

    const res = buildCreateListingPayload({
      draft,
      uploadedById: {
        [photo1]: { serverId: 'srv-p1', kind: 'photo' },
        [photo2]: { serverId: 'srv-p2', kind: 'photo' },
        [video1]: { serverId: 'srv-v1', kind: 'video' },
      },
    });

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.media.photoServerIds).toEqual(['srv-p2', 'srv-p1']);
    expect(res.payload.media.videoServerIds).toEqual(['srv-v1']);
    expect(res.payload.media.coverPhotoServerId).toBe('srv-p2');
    expect(res.payload.priceAmount).toBe(100);
  });

  it('returns missing_uploaded_refs when any id has no uploaded ref', () => {
    const photo1: LocalMediaItemId = 'photo:p1';
    const video1: LocalMediaItemId = 'video:v1';

    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      photoIds: [photo1],
      videoIds: [video1],
      mediaById: {
        [photo1]: { id: photo1, kind: 'photo', localUri: 'file://p1', meta: { kind: 'photo', uri: 'file://p1' } },
        [video1]: { id: video1, kind: 'video', localUri: 'file://v1', meta: { kind: 'video', uri: 'file://v1' } },
      },
    };

    const res = buildCreateListingPayload({
      draft,
      uploadedById: {
        [photo1]: { serverId: 'srv-p1', kind: 'photo' },
        // missing video1
      },
    });

    expect(res).toEqual({ ok: false, reason: 'missing_uploaded_refs', missingIds: [video1] });
  });

  it('parses priceAmount into number; returns null on invalid', () => {
    const photo1: LocalMediaItemId = 'photo:p1';
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      priceAmount: 'NaN',
      photoIds: [photo1],
      videoIds: [],
      mediaById: {
        [photo1]: { id: photo1, kind: 'photo', localUri: 'file://p1', meta: { kind: 'photo', uri: 'file://p1' } },
      },
    };

    const res = buildCreateListingPayload({
      draft,
      uploadedById: {
        [photo1]: { serverId: 'srv-p1', kind: 'photo' },
      },
    });

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.priceAmount).toBeNull();
  });

  it('returns media_policy_violation when video is attached for disallowed category', () => {
    const photo1: LocalMediaItemId = 'photo:p1';
    const video1: LocalMediaItemId = 'video:v1';
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      categorySlug: 'electronics',
      photoIds: [photo1],
      videoIds: [video1],
      mediaById: {
        [photo1]: { id: photo1, kind: 'photo', localUri: 'file://p1', meta: { kind: 'photo', uri: 'file://p1' } },
        [video1]: { id: video1, kind: 'video', localUri: 'file://v1', meta: { kind: 'video', uri: 'file://v1' } },
      },
    };

    const res = buildCreateListingPayload({
      draft,
      uploadedById: {
        [photo1]: { serverId: 'srv-p1', kind: 'photo' },
        [video1]: { serverId: 'srv-v1', kind: 'video' },
      },
      mediaPolicy: createMediaPolicy({ categorySlug: 'electronics' }),
    });

    expect(res).toEqual({
      ok: false,
      reason: 'media_policy_violation',
      violation: { code: 'video_not_allowed' },
    });
  });

  it('returns media_policy_violation when video count exceeds policy maxCount', () => {
    const photo1: LocalMediaItemId = 'photo:p1';
    const video1: LocalMediaItemId = 'video:v1';
    const video2: LocalMediaItemId = 'video:v2';
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      categorySlug: 'auto',
      photoIds: [photo1],
      videoIds: [video1, video2],
      mediaById: {
        [photo1]: { id: photo1, kind: 'photo', localUri: 'file://p1', meta: { kind: 'photo', uri: 'file://p1' } },
        [video1]: { id: video1, kind: 'video', localUri: 'file://v1', meta: { kind: 'video', uri: 'file://v1' } },
        [video2]: { id: video2, kind: 'video', localUri: 'file://v2', meta: { kind: 'video', uri: 'file://v2' } },
      },
    };

    const res = buildCreateListingPayload({
      draft,
      uploadedById: {
        [photo1]: { serverId: 'srv-p1', kind: 'photo' },
        [video1]: { serverId: 'srv-v1', kind: 'video' },
        [video2]: { serverId: 'srv-v2', kind: 'video' },
      },
      mediaPolicy: createMediaPolicy({ categorySlug: 'auto' }),
    });

    expect(res).toEqual({
      ok: false,
      reason: 'media_policy_violation',
      violation: { code: 'video_limit_reached' },
    });
  });

  it('returns media_policy_violation when video duration exceeds policy maxDurationSec', () => {
    const photo1: LocalMediaItemId = 'photo:p1';
    const video1: LocalMediaItemId = 'video:v1';
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      categorySlug: 'auto',
      photoIds: [photo1],
      videoIds: [video1],
      mediaById: {
        [photo1]: { id: photo1, kind: 'photo', localUri: 'file://p1', meta: { kind: 'photo', uri: 'file://p1' } },
        [video1]: {
          id: video1,
          kind: 'video',
          localUri: 'file://v1',
          meta: { kind: 'video', uri: 'file://v1', durationMs: 61_000 },
        },
      },
    };

    const res = buildCreateListingPayload({
      draft,
      uploadedById: {
        [photo1]: { serverId: 'srv-p1', kind: 'photo' },
        [video1]: { serverId: 'srv-v1', kind: 'video' },
      },
      mediaPolicy: createMediaPolicy({ categorySlug: 'auto' }),
    });

    expect(res).toEqual({
      ok: false,
      reason: 'media_policy_violation',
      violation: { code: 'video_too_long' },
    });
  });
});

