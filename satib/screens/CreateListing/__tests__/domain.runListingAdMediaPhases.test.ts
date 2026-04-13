import { createLocalMediaItem } from '@/features/listing-wizard';
import type { LocalMediaItem } from '@/features/listing-wizard';

import { runListingAdMediaPhases } from '../domain/listingAdSubmit/runListingAdMediaPhases';
import type { ListingAdMediaPorts } from '../domain/listingAdSubmit/mediaPorts';

function portsStub(overrides: Partial<ListingAdMediaPorts> = {}): ListingAdMediaPorts {
  return {
    ensureUploadableFileUriWithMeta: jest.fn(async () => ({ ok: true as const, uri: 'file://x', didCopy: false })),
    uploadMediaBatch: jest.fn(async () => ({ uploadedById: {}, failedById: {} })) as ListingAdMediaPorts['uploadMediaBatch'],
    buildUploadPlan: jest.fn(() => ({ uploadableItems: [], failedById: {} })),
    cleanupTempFiles: jest.fn(async () => undefined),
    ...overrides,
  };
}

describe('runListingAdMediaPhases', () => {
  it('returns remote-only success when uploadOne is undefined', async () => {
    const p = createLocalMediaItem({
      kind: 'photo',
      localUri: 'https://example.com/remote.jpg',
      meta: { kind: 'photo', uri: 'https://example.com/remote.jpg' },
    });
    const items: LocalMediaItem[] = [p];
    const ports = portsStub();

    const res = await runListingAdMediaPhases({
      items,
      uploadOne: undefined,
      concurrency: 2,
      ports,
    });

    expect(res.kind).toBe('success');
    if (res.kind !== 'success') throw new Error('expected success');
    expect(res.publishMerge).toBeUndefined();
    expect(ports.ensureUploadableFileUriWithMeta).not.toHaveBeenCalled();
  });

  it('blocked_unsupported when ensure fails', async () => {
    const p = createLocalMediaItem({
      kind: 'photo',
      localUri: 'ph://bad',
      meta: { kind: 'photo', uri: 'ph://bad' },
    });
    const ports = portsStub({
      ensureUploadableFileUriWithMeta: jest.fn(async () => ({ ok: false as const, reason: 'unsupported_scheme' as const })),
    });

    const res = await runListingAdMediaPhases({
      items: [p],
      uploadOne: async () => ({ serverId: 's', kind: 'photo' }),
      concurrency: 2,
      ports,
    });

    expect(res).toMatchObject({
      kind: 'blocked_unsupported',
      unsupportedCount: 1,
      publishMerge: { uploadedById: {}, failedById: { [p.id]: 'unsupported_uri_scheme' } },
    });
    expect(ports.cleanupTempFiles).toHaveBeenCalled();
  });

  it('runs batch and returns success with merge + log', async () => {
    const p = createLocalMediaItem({
      kind: 'photo',
      localUri: 'file://a.jpg',
      meta: { kind: 'photo', uri: 'file://a.jpg' },
    });
    const uploadOne = jest.fn(async () => ({ serverId: 'srv-1', kind: 'photo' as const }));
    const ports = portsStub({
      buildUploadPlan: jest.fn(() => ({ uploadableItems: [p], failedById: {} })),
      uploadMediaBatch: jest.fn(async () => ({
        uploadedById: { [p.id]: { serverId: 'srv-1', kind: 'photo' as const } },
        failedById: {},
      })) as ListingAdMediaPorts['uploadMediaBatch'],
    });

    const res = await runListingAdMediaPhases({
      items: [p],
      uploadOne,
      concurrency: 2,
      ports,
    });

    expect(res.kind).toBe('success');
    if (res.kind !== 'success') throw new Error('expected success');
    expect(res.uploadBatchLog).toEqual({ totalCount: 1, uploadedCount: 1, failedCount: 0 });
    expect(res.mergedUploadedById[p.id]).toEqual({ serverId: 'srv-1', kind: 'photo' });
    expect(ports.uploadMediaBatch).toHaveBeenCalled();
  });

  it('forwards onMediaItemSettled to uploadMediaBatch as onItemSettled', async () => {
    const p = createLocalMediaItem({
      kind: 'photo',
      localUri: 'file://a.jpg',
      meta: { kind: 'photo', uri: 'file://a.jpg' },
    });
    const onMediaItemSettled = jest.fn();
    const uploadedRef = { serverId: 'srv-1', kind: 'photo' as const };
    const ports = portsStub({
      buildUploadPlan: jest.fn(() => ({ uploadableItems: [p], failedById: {} })),
      uploadMediaBatch: jest.fn(async (args) => {
        expect(args.onItemSettled).toBe(onMediaItemSettled);
        args.onItemSettled?.(p, { ok: true, uploaded: uploadedRef });
        return { uploadedById: { [p.id]: uploadedRef }, failedById: {} };
      }) as ListingAdMediaPorts['uploadMediaBatch'],
    });

    await runListingAdMediaPhases({
      items: [p],
      uploadOne: async () => uploadedRef,
      concurrency: 2,
      ports,
      onMediaItemSettled,
    });

    expect(onMediaItemSettled).toHaveBeenCalledTimes(1);
    expect(onMediaItemSettled).toHaveBeenCalledWith(p, { ok: true, uploaded: uploadedRef });
  });

  it('blocked_upload_partial when batch has failures', async () => {
    const p1 = createLocalMediaItem({
      kind: 'photo',
      localUri: 'file://a.jpg',
      meta: { kind: 'photo', uri: 'file://a.jpg' },
    });
    const p2 = createLocalMediaItem({
      kind: 'photo',
      localUri: 'file://b.jpg',
      meta: { kind: 'photo', uri: 'file://b.jpg' },
    });
    const ports = portsStub({
      buildUploadPlan: jest.fn(() => ({ uploadableItems: [p1, p2], failedById: {} })),
      uploadMediaBatch: jest.fn(async () => ({
        uploadedById: { [p1.id]: { serverId: 's1', kind: 'photo' as const } },
        failedById: { [p2.id]: 'temp' },
      })) as ListingAdMediaPorts['uploadMediaBatch'],
    });

    const res = await runListingAdMediaPhases({
      items: [p1, p2],
      uploadOne: async () => ({ serverId: 'x', kind: 'photo' }),
      concurrency: 2,
      ports,
    });

    expect(res.kind).toBe('blocked_upload_partial');
    if (res.kind !== 'blocked_upload_partial') throw new Error('expected partial');
    expect(res.mergedUploadedById[p1.id]).toEqual({ serverId: 's1', kind: 'photo' });
    expect(res.publishMerge.uploadedById).toBe(res.mergedUploadedById);
    expect(res.publishMerge.failedById[p2.id]).toBe('temp');
    expect(res.uploadBatchLog.failedCount).toBe(1);
  });

  it('blocked_unsupported when buildUploadPlan marks items failed', async () => {
    const p = createLocalMediaItem({
      kind: 'photo',
      localUri: 'ph://x',
      meta: { kind: 'photo', uri: 'ph://x' },
    });
    const ports = portsStub({
      buildUploadPlan: jest.fn(() => ({
        uploadableItems: [],
        failedById: { [p.id]: 'unsupported_uri_scheme' },
      })),
    });

    const res = await runListingAdMediaPhases({
      items: [p],
      uploadOne: async () => ({ serverId: 's', kind: 'photo' }),
      concurrency: 2,
      ports,
    });

    expect(res.kind).toBe('blocked_unsupported');
  });
});
