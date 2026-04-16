import React from 'react';
import { act, renderHook } from '@testing-library/react-native';

import { CreateListingFlowProvider } from '../flow/CreateListingFlowProvider';
import { ListingWizardProvider, type ListingWizardState } from '@/features/listing-wizard';
import { createLocalMediaItem, initialListingWizardState } from '@/features/listing-wizard';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import type { RunListingAdPersistPhaseInput } from '../domain';

import { computeRetryPublishMerge, usePublishListing } from '../hooks/usePublishListing';

const mockShowBriefHintToast = jest.fn();
const mockNavigation = {
  goBack: jest.fn(),
  navigate: jest.fn(),
};

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => mockNavigation,
  };
});

jest.mock('@/components/Molecules/BriefHintToast/briefHintToast', () => ({
  showBriefHintToast: (...args: unknown[]) => mockShowBriefHintToast(...args),
}));

jest.mock('@/hooks/useSatibRuntimeSettings', () => ({
  useSatibRuntimeSettings: () => ({ locale: 'ru' }),
}));

function makeStateWithMedia(): ListingWizardState {
  const p1 = createLocalMediaItem({ kind: 'photo', localUri: 'file://p1.jpg', meta: { kind: 'photo', uri: 'file://p1.jpg' } });
  const p2 = createLocalMediaItem({ kind: 'photo', localUri: 'file://p2.jpg', meta: { kind: 'photo', uri: 'file://p2.jpg' } });
  const p3 = createLocalMediaItem({ kind: 'photo', localUri: 'file://p3.jpg', meta: { kind: 'photo', uri: 'file://p3.jpg' } });
  const v1 = createLocalMediaItem({ kind: 'video', localUri: 'file://v1.mp4', meta: { kind: 'video', uri: 'file://v1.mp4' } });
  return {
    ...initialListingWizardState,
    stepIndex: 6,
    draft: {
      ...initialListingWizardState.draft,
      categoryId: 'auto',
      categoryPath: [{ id: 'auto', title: 'Auto' }],
      photoIds: [p1.id, p2.id, p3.id],
      videoIds: [v1.id],
      mediaById: {
        [p1.id]: p1,
        [p2.id]: p2,
        [p3.id]: p3,
        [v1.id]: v1,
      },
    },
  };
}

function createWrapper({
  state,
  flowMode = 'create',
  sourceAdId = null,
}: {
  state: ListingWizardState;
  flowMode?: 'create' | 'edit' | 'republish';
  sourceAdId?: string | null;
}) {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <LinguiProvider>
        <CreateListingFlowProvider flowMode={flowMode} sourceAdId={sourceAdId}>
          <ListingWizardProvider initialState={state}>{children}</ListingWizardProvider>
        </CreateListingFlowProvider>
      </LinguiProvider>
    );
  };
}

describe('computeRetryPublishMerge', () => {
  it('merges ensure/plan failures into base failed map', () => {
    const baseFailed = { a: 'old', b: 'old' } as Record<string, string>;
    const merged = computeRetryPublishMerge(baseFailed, ['a', 'b'], {
      kind: 'blocked_unsupported',
      publishMerge: { uploadedById: {}, failedById: { a: 'unsupported_uri_scheme' } },
      unsupportedCount: 1,
    });
    expect(merged).toEqual({
      uploadedById: {},
      failedById: { a: 'unsupported_uri_scheme', b: 'old' },
    });
  });

  it('clears retried ids from failed when upload succeeds and keeps non-retried failures', () => {
    const baseFailed = { a: 'temp', b: 'temp', c: 'orphan' } as Record<string, string>;
    const merged = computeRetryPublishMerge(baseFailed, ['a', 'b'], {
      kind: 'success',
      mergedUploadedById: {
        a: { serverId: 's1', kind: 'photo' },
        b: { serverId: 's2', kind: 'photo' },
      },
      publishMerge: {
        uploadedById: {
          a: { serverId: 's1', kind: 'photo' },
          b: { serverId: 's2', kind: 'photo' },
        },
        failedById: {},
      },
    });
    expect(merged?.failedById).toEqual({ c: 'orphan' });
  });

  it('on partial batch removes succeeded retry ids then applies batch failures', () => {
    const baseFailed = { a: 'temp', b: 'temp' } as Record<string, string>;
    const merged = computeRetryPublishMerge(baseFailed, ['a', 'b'], {
      kind: 'blocked_upload_partial',
      mergedUploadedById: { a: { serverId: 's1', kind: 'photo' } },
      publishMerge: {
        uploadedById: { a: { serverId: 's1', kind: 'photo' } },
        failedById: { b: 'net' },
      },
      uploadBatchLog: { totalCount: 2, uploadedCount: 1, failedCount: 1 },
    });
    expect(merged?.failedById).toEqual({ b: 'net' });
  });
});

describe('usePublishListing', () => {
  beforeEach(() => {
    mockShowBriefHintToast.mockReset();
  });

  it('does not keep stale failed media for next publish attempt', async () => {
    let uploadPhase: 'fail-one' | 'ok' = 'fail-one';
    let persistFails = false;
    const state = makeStateWithMedia();
    const videoId = state.draft.videoIds[0]!;

    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => {
      if (persistFails) {
        return { kind: 'failed' as const, error: new Error('persist_api') };
      }
      return { kind: 'success' as const };
    });

    const failedOnce = new Set([videoId]);
    const wrapper = createWrapper({ state });

    const { result } = renderHook(
      () =>
        usePublishListing({
          concurrency: 2,
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          uploadOne: async (item) => {
            if (uploadPhase === 'fail-one' && failedOnce.has(item.id)) {
              failedOnce.delete(item.id);
              throw new Error('temp');
            }
            return { serverId: `srv-${item.id}`, kind: item.kind };
          },
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(Object.keys(result.current.state.failedById)).toContain(videoId);
    expect(result.current.canRetryFailedMedia).toBe(true);

    uploadPhase = 'ok';
    persistFails = true;

    await act(async () => {
      await result.current.publish();
    });

    expect(result.current.state.status).toBe('failed');
    expect(result.current.state.errorMessage).toBe('persist_api');
    expect(Object.keys(result.current.state.failedById)).toHaveLength(0);
    expect(result.current.canRetryFailedMedia).toBe(false);
  });

  it('keeps failedById and allows retryFailed; retry runs persist after upload success', async () => {
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({ kind: 'success' as const }));

    const state = makeStateWithMedia();
    const videoId = state.draft.videoIds[0]!;
    const photoId = state.draft.photoIds[0]!;
    const failedOnce = new Set([videoId]);

    const wrapper = createWrapper({ state });

    const { result } = renderHook(
      () =>
        usePublishListing({
          concurrency: 2,
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          uploadOne: async (item) => {
            if (failedOnce.has(item.id)) {
              failedOnce.delete(item.id);
              throw new Error('temp');
            }
            return { serverId: `srv-${item.id}`, kind: item.kind };
          },
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(runPersistPhase).toHaveBeenCalledTimes(0);
    expect(result.current.state.failedById[videoId]).toBe('temp');
    expect(result.current.state.uploadedById[photoId]?.serverId).toBe(`srv-${photoId}`);

    await act(async () => {
      await result.current.retryFailed();
    });

    expect(runPersistPhase).toHaveBeenCalledTimes(1);
    const persistInput = runPersistPhase.mock.calls[0]![0];
    expect(persistInput.uploadedById[photoId]?.serverId).toBe(`srv-${photoId}`);
    expect(persistInput.uploadedById[videoId]?.serverId).toBe(`srv-${videoId}`);
    expect(persistInput.intent).toEqual({ kind: 'create' });

    expect(Object.keys(result.current.state.failedById)).toHaveLength(0);
    expect(result.current.state.uploadedById[videoId]?.serverId).toBe(`srv-${videoId}`);
    expect(result.current.state.status).toBe('success');
  });

  it('retryFailed does not set success when persist fails after successful retry upload', async () => {
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({
      kind: 'failed' as const,
      error: new Error('api'),
    }));

    const state = makeStateWithMedia();
    const videoId = state.draft.videoIds[0]!;
    const failedOnce = new Set([videoId]);

    const wrapper = createWrapper({ state });

    const { result } = renderHook(
      () =>
        usePublishListing({
          concurrency: 2,
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          uploadOne: async (item) => {
            if (failedOnce.has(item.id)) {
              failedOnce.delete(item.id);
              throw new Error('temp');
            }
            return { serverId: `srv-${item.id}`, kind: item.kind };
          },
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    await act(async () => {
      await result.current.retryFailed();
    });

    expect(runPersistPhase).toHaveBeenCalledTimes(1);
    expect(result.current.state.status).toBe('failed');
    expect(result.current.state.errorMessage).toBe('api');
  });

  it('blocks unsupported uri schemes and marks them as failed', async () => {
    const p1 = createLocalMediaItem({ kind: 'photo', localUri: 'ph://abc', meta: { kind: 'photo', uri: 'ph://abc' } });
    const v1 = createLocalMediaItem({ kind: 'video', localUri: 'content://xyz', meta: { kind: 'video', uri: 'content://xyz' } });
    const state: ListingWizardState = {
      ...initialListingWizardState,
      stepIndex: 6,
      draft: {
        ...initialListingWizardState.draft,
        categoryId: 'auto',
        categoryPath: [{ id: 'auto', title: 'Auto' }],
        photoIds: [p1.id],
        videoIds: [v1.id],
        mediaById: {
          [p1.id]: p1,
          [v1.id]: v1,
        },
      },
    };

    const wrapper = createWrapper({ state });

    const { result } = renderHook(
      () =>
        usePublishListing({
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          uploadOne: async () => ({ serverId: 'srv', kind: 'photo' }),
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(result.current.state.failedById[p1.id]).toBe('unsupported_uri_scheme');
    expect(result.current.state.failedById[v1.id]).toBe('copy_failed');
  });

  it('emits publish pipeline events in order when onPublishEvent is set', async () => {
    const onPublishEvent = jest.fn();
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({
      kind: 'success' as const,
      adId: 'ad-new-1',
    }));

    const p1 = createLocalMediaItem({
      kind: 'photo',
      localUri: 'file://p1.jpg',
      meta: { kind: 'photo', uri: 'file://p1.jpg' },
    });
    const state: ListingWizardState = {
      ...initialListingWizardState,
      stepIndex: 6,
      draft: {
        ...initialListingWizardState.draft,
        title: '0123456789012345',
        description: '01234567890123456789012345678901234567890',
        categoryId: 'cat',
        location: { latitude: 41, longitude: 69, addressLabel: 'Addr', cityName: 'Ташкент' },
        photoIds: [p1.id],
        videoIds: [],
        mediaById: { [p1.id]: p1 },
      },
    };

    const uploadBatchLog = { totalCount: 1, uploadedCount: 1, failedCount: 0 };
    const runListingAdMediaPhases = jest.fn(async () => ({
      kind: 'success' as const,
      mergedUploadedById: { [p1.id]: { serverId: 's1', kind: 'photo' as const } },
      publishMerge: {
        uploadedById: { [p1.id]: { serverId: 's1', kind: 'photo' as const } },
        failedById: {},
      },
      uploadBatchLog,
    }));

    const wrapper = createWrapper({ state });

    const { result } = renderHook(
      () =>
        usePublishListing({
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          uploadOne: async (item) => ({ serverId: `srv-${item.id}`, kind: item.kind }),
          runPersistPhase,
          runListingAdMediaPhases,
          onPublishEvent,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    const types = onPublishEvent.mock.calls.map((c) => c[0].type);
    expect(types[0]).toBe('publish_started');
    expect(types).toContain('media_batch_summary');
    expect(types).toContain('persist_started');
    expect(types.indexOf('publish_started')).toBeLessThan(types.indexOf('media_batch_summary'));
    expect(types.indexOf('media_batch_summary')).toBeLessThan(types.indexOf('persist_started'));
    expect(runListingAdMediaPhases).toHaveBeenCalledTimes(1);
    expect(runPersistPhase).toHaveBeenCalledTimes(1);
    expect(result.current.state.status).toBe('success');
  });

  it('calls runPersistPhase with create intent after successful upload', async () => {
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({ kind: 'success' as const }));

    const p1 = createLocalMediaItem({
      kind: 'photo',
      localUri: 'file://p1.jpg',
      meta: { kind: 'photo', uri: 'file://p1.jpg' },
    });
    const state: ListingWizardState = {
      ...initialListingWizardState,
      stepIndex: 6,
      draft: {
        ...initialListingWizardState.draft,
        title: '0123456789012345',
        description: '01234567890123456789012345678901234567890',
        categoryId: 'cat',
        location: { latitude: 41, longitude: 69, addressLabel: 'Addr', cityName: 'Ташкент' },
        photoIds: [p1.id],
        videoIds: [],
        mediaById: { [p1.id]: p1 },
      },
    };

    const wrapper = createWrapper({ state });

    const { result } = renderHook(
      () =>
        usePublishListing({
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          uploadOne: async (item) => ({ serverId: `srv-${item.id}`, kind: item.kind }),
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(runPersistPhase).toHaveBeenCalledTimes(1);
    expect(runPersistPhase.mock.calls[0]![0].intent).toEqual({ kind: 'create' });
    expect(result.current.state.status).toBe('success');
  });

  it('calls runPersistPhase with update intent in edit flow', async () => {
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({ kind: 'success' as const }));

    const p1 = createLocalMediaItem({
      kind: 'photo',
      localUri: 'file://p1.jpg',
      meta: { kind: 'photo', uri: 'file://p1.jpg' },
    });
    const state: ListingWizardState = {
      ...initialListingWizardState,
      stepIndex: 6,
      draft: {
        ...initialListingWizardState.draft,
        title: '0123456789012345',
        description: '01234567890123456789012345678901234567890',
        categoryId: 'cat',
        location: { latitude: 41, longitude: 69, addressLabel: 'Addr', cityName: 'Ташкент' },
        photoIds: [p1.id],
        videoIds: [],
        mediaById: { [p1.id]: p1 },
      },
    };

    const wrapper = createWrapper({ state, flowMode: 'edit', sourceAdId: 'ad-src-42' });

    const { result } = renderHook(
      () =>
        usePublishListing({
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          uploadOne: async (item) => ({ serverId: `srv-${item.id}`, kind: item.kind }),
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(runPersistPhase).toHaveBeenCalledTimes(1);
    expect(runPersistPhase.mock.calls[0]![0].intent).toEqual({ kind: 'update', adId: 'ad-src-42' });
  });

  it('blocks update when new local photos exist but uploader is not wired', async () => {
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({ kind: 'success' as const }));

    const p1 = createLocalMediaItem({
      kind: 'photo',
      localUri: 'file://p1.jpg',
      meta: { kind: 'photo', uri: 'file://p1.jpg' },
    });
    const state: ListingWizardState = {
      ...initialListingWizardState,
      stepIndex: 6,
      draft: {
        ...initialListingWizardState.draft,
        title: '0123456789012345',
        description: '01234567890123456789012345678901234567890',
        categoryId: 'cat',
        location: { latitude: 41, longitude: 69, addressLabel: 'Addr', cityName: 'Ташкент' },
        photoIds: [p1.id],
        videoIds: [],
        mediaById: { [p1.id]: p1 },
      },
    };

    const wrapper = createWrapper({ state, flowMode: 'edit', sourceAdId: 'ad-src-42' });

    const { result } = renderHook(
      () =>
        usePublishListing({
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(runPersistPhase).toHaveBeenCalledTimes(0);
    expect(result.current.state.status).toBe('failed');
    expect(result.current.state.errorMessage).toBe('missing_uploader');
  });

  it('edit/republish: partial upload failure still runs persist (FU-PERSIST-1)', async () => {
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({ kind: 'success' as const }));

    const p1 = createLocalMediaItem({
      kind: 'photo',
      localUri: 'file://p1.jpg',
      meta: { kind: 'photo', uri: 'file://p1.jpg' },
    });
    const p2 = createLocalMediaItem({
      kind: 'photo',
      localUri: 'file://p2.jpg',
      meta: { kind: 'photo', uri: 'file://p2.jpg' },
    });
    const state: ListingWizardState = {
      ...initialListingWizardState,
      stepIndex: 6,
      draft: {
        ...initialListingWizardState.draft,
        title: '0123456789012345',
        description: '01234567890123456789012345678901234567890',
        categoryId: 'cat',
        location: { latitude: 41, longitude: 69, addressLabel: 'Addr', cityName: 'Ташкент' },
        photoIds: [p1.id, p2.id],
        videoIds: [],
        mediaById: { [p1.id]: p1, [p2.id]: p2 },
      },
    };

    const partialResult = {
      kind: 'blocked_upload_partial' as const,
      mergedUploadedById: {
        [p1.id]: { serverId: 's1', kind: 'photo' as const },
      },
      publishMerge: {
        uploadedById: { [p1.id]: { serverId: 's1', kind: 'photo' as const } },
        failedById: { [p2.id]: 'net' },
      },
      uploadBatchLog: { totalCount: 2, uploadedCount: 1, failedCount: 1 },
    };

    const wrapper = createWrapper({ state, flowMode: 'edit', sourceAdId: 'ad-partial-1' });

    const { result } = renderHook(
      () =>
        usePublishListing({
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          /** В Jest дефолтный uploader отключён; guard `missing_uploader` требует uploadOne при локальных фото. */
          uploadOne: async (item) => ({ serverId: `mock-${item.id}`, kind: item.kind }),
          runListingAdMediaPhases: async () => partialResult,
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(runPersistPhase).toHaveBeenCalledTimes(1);
    expect(runPersistPhase.mock.calls[0]![0].intent).toEqual({ kind: 'update', adId: 'ad-partial-1' });
    expect(runPersistPhase.mock.calls[0]![0].uploadedById[p1.id]?.serverId).toBe('s1');
    expect(result.current.state.status).toBe('success');
    expect(result.current.state.failedById[p2.id]).toBe('net');
  });

  it('create flow: partial upload failure does not run persist', async () => {
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({ kind: 'success' as const }));

    const p1 = createLocalMediaItem({
      kind: 'photo',
      localUri: 'file://p1.jpg',
      meta: { kind: 'photo', uri: 'file://p1.jpg' },
    });
    const p2 = createLocalMediaItem({
      kind: 'photo',
      localUri: 'file://p2.jpg',
      meta: { kind: 'photo', uri: 'file://p2.jpg' },
    });
    const state: ListingWizardState = {
      ...initialListingWizardState,
      stepIndex: 6,
      draft: {
        ...initialListingWizardState.draft,
        title: '0123456789012345',
        description: '01234567890123456789012345678901234567890',
        categoryId: 'cat',
        location: { latitude: 41, longitude: 69, addressLabel: 'Addr', cityName: 'Ташкент' },
        photoIds: [p1.id, p2.id],
        videoIds: [],
        mediaById: { [p1.id]: p1, [p2.id]: p2 },
      },
    };

    const partialResult = {
      kind: 'blocked_upload_partial' as const,
      mergedUploadedById: { [p1.id]: { serverId: 's1', kind: 'photo' as const } },
      publishMerge: {
        uploadedById: { [p1.id]: { serverId: 's1', kind: 'photo' as const } },
        failedById: { [p2.id]: 'net' },
      },
      uploadBatchLog: { totalCount: 2, uploadedCount: 1, failedCount: 1 },
    };

    const wrapper = createWrapper({ state });

    const { result } = renderHook(
      () =>
        usePublishListing({
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          runListingAdMediaPhases: async () => partialResult,
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(runPersistPhase).toHaveBeenCalledTimes(0);
    expect(result.current.state.status).toBe('failed');
    expect(result.current.state.errorMessage).toBe('upload_failed');
  });

  it('blocks publish before upload when category policy disallows video', async () => {
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({ kind: 'success' as const }));
    const runListingAdMediaPhases = jest.fn(async () => ({
      kind: 'success' as const,
      mergedUploadedById: {},
      publishMerge: { uploadedById: {}, failedById: {} },
    }));
    const state = makeStateWithMedia();
    state.draft.categoryId = 'electronics';
    state.draft.categoryPath = [{ id: 'electronics', title: 'Electronics' }];

    const wrapper = createWrapper({ state });

    const { result } = renderHook(
      () =>
        usePublishListing({
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          uploadOne: async (item) => ({ serverId: `srv-${item.id}`, kind: item.kind }),
          runListingAdMediaPhases,
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(runListingAdMediaPhases).toHaveBeenCalledTimes(0);
    expect(runPersistPhase).toHaveBeenCalledTimes(0);
    expect(result.current.state.status).toBe('failed');
    expect(result.current.state.errorMessage).toBe('video_not_allowed');
    expect(mockShowBriefHintToast).toHaveBeenCalledWith('Для этой категории нельзя добавлять видео');
  });

  it('edit flow with existing videos: keeps policy block before upload', async () => {
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({ kind: 'success' as const }));
    const runListingAdMediaPhases = jest.fn(async () => ({
      kind: 'success' as const,
      mergedUploadedById: {},
      publishMerge: { uploadedById: {}, failedById: {} },
    }));
    const state = makeStateWithMedia();
    state.draft.categoryId = 'electronics';
    state.draft.categoryPath = [{ id: 'electronics', title: 'Electronics' }];

    const wrapper = createWrapper({ state, flowMode: 'edit', sourceAdId: 'ad-edit-1' });

    const { result } = renderHook(
      () =>
        usePublishListing({
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          uploadOne: async (item) => ({ serverId: `srv-${item.id}`, kind: item.kind }),
          runListingAdMediaPhases,
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(runListingAdMediaPhases).toHaveBeenCalledTimes(0);
    expect(runPersistPhase).toHaveBeenCalledTimes(0);
    expect(result.current.state.status).toBe('failed');
    expect(result.current.state.errorMessage).toBe('video_not_allowed');
    expect(mockShowBriefHintToast).toHaveBeenCalledWith('Для этой категории нельзя добавлять видео');
  });

  it('republish flow with existing videos blocks publish before upload when video is disallowed', async () => {
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({ kind: 'success' as const }));
    const runListingAdMediaPhases = jest.fn(async () => ({
      kind: 'success' as const,
      mergedUploadedById: {},
      publishMerge: { uploadedById: {}, failedById: {} },
    }));
    const state = makeStateWithMedia();
    const existingVideoId = state.draft.videoIds[0]!;
    state.draft.mediaById[existingVideoId] = {
      ...state.draft.mediaById[existingVideoId]!,
      localUri: 'https://cdn.example.com/existing-video.mp4',
      meta: {
        kind: 'video',
        uri: 'https://cdn.example.com/existing-video.mp4',
        durationMs: 20_000,
      },
    };
    state.draft.categoryId = 'electronics';
    state.draft.categoryPath = [{ id: 'electronics', title: 'Electronics' }];

    const wrapper = createWrapper({ state, flowMode: 'republish', sourceAdId: 'ad-republish-1' });

    const { result } = renderHook(
      () =>
        usePublishListing({
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          uploadOne: async (item) => ({ serverId: `srv-${item.id}`, kind: item.kind }),
          runListingAdMediaPhases,
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(runListingAdMediaPhases).toHaveBeenCalledTimes(0);
    expect(runPersistPhase).toHaveBeenCalledTimes(0);
    expect(result.current.state.status).toBe('failed');
    expect(result.current.state.errorMessage).toBe('video_not_allowed');
    expect(mockShowBriefHintToast).toHaveBeenCalledWith('Для этой категории нельзя добавлять видео');
  });

  it('blocks publish before upload when video duration exceeds policy maxDurationSec', async () => {
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({ kind: 'success' as const }));
    const runListingAdMediaPhases = jest.fn(async () => ({
      kind: 'success' as const,
      mergedUploadedById: {},
      publishMerge: { uploadedById: {}, failedById: {} },
    }));
    const state = makeStateWithMedia();
    const videoId = state.draft.videoIds[0]!;
    const video = state.draft.mediaById[videoId];
    if (video) {
      video.meta = { ...(video.meta ?? { kind: 'video', uri: video.localUri }), durationMs: 61_000 };
    }

    const wrapper = createWrapper({ state });

    const { result } = renderHook(
      () =>
        usePublishListing({
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          uploadOne: async (item) => ({ serverId: `srv-${item.id}`, kind: item.kind }),
          runListingAdMediaPhases,
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(runListingAdMediaPhases).toHaveBeenCalledTimes(0);
    expect(runPersistPhase).toHaveBeenCalledTimes(0);
    expect(result.current.state.status).toBe('failed');
    expect(result.current.state.errorMessage).toBe('video_too_long');
    expect(mockShowBriefHintToast).toHaveBeenCalledWith('Длительность видео не должна превышать 60 секунд');
  });

  it('blocks publish before upload when video count exceeds policy maxCount', async () => {
    const runPersistPhase = jest.fn(async (_input: RunListingAdPersistPhaseInput) => ({ kind: 'success' as const }));
    const runListingAdMediaPhases = jest.fn(async () => ({
      kind: 'success' as const,
      mergedUploadedById: {},
      publishMerge: { uploadedById: {}, failedById: {} },
    }));
    const state = makeStateWithMedia();
    const extraVideo = createLocalMediaItem({
      kind: 'video',
      localUri: 'file://v2.mp4',
      meta: { kind: 'video', uri: 'file://v2.mp4', durationMs: 10_000 },
    });
    state.draft.videoIds = [...state.draft.videoIds, extraVideo.id];
    state.draft.mediaById[extraVideo.id] = extraVideo;

    const wrapper = createWrapper({ state });

    const { result } = renderHook(
      () =>
        usePublishListing({
          settings: { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any,
          uploadOne: async (item) => ({ serverId: `srv-${item.id}`, kind: item.kind }),
          runListingAdMediaPhases,
          runPersistPhase,
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(runListingAdMediaPhases).toHaveBeenCalledTimes(0);
    expect(runPersistPhase).toHaveBeenCalledTimes(0);
    expect(result.current.state.status).toBe('failed');
    expect(result.current.state.errorMessage).toBe('video_limit_reached');
    expect(mockShowBriefHintToast).toHaveBeenCalledWith('Можно добавить только одно видео');
  });
});

