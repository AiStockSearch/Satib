import React from 'react';
import { act, renderHook } from '@testing-library/react-native';

import { CreateListingFlowProvider } from '../flow/CreateListingFlowProvider';
import type { ListingWizardState } from '@/features/listing-wizard';
import { createLocalMediaItem, initialListingWizardState } from '@/features/listing-wizard';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { usePublishListing } from './usePublishListing';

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

describe('usePublishListing', () => {
  it('keeps failedById and allows retryFailed', async () => {
    const state = makeStateWithMedia();
    const videoId = state.draft.videoIds[0]!;
    const photoId = state.draft.photoIds[0]!;
    const failedOnce = new Set([videoId]);

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <LinguiProvider>
        <CreateListingFlowProvider initialWizardState={state}>{children}</CreateListingFlowProvider>
      </LinguiProvider>
    );

    const { result } = renderHook(
      () =>
        usePublishListing({
          concurrency: 2,
          uploadOne: async (item) => {
            if (failedOnce.has(item.id)) {
              failedOnce.delete(item.id);
              throw new Error('temp');
            }
            return { serverId: `srv-${item.id}`, kind: item.kind };
          },
        }),
      { wrapper },
    );

    await act(async () => {
      await result.current.publish();
    });

    expect(result.current.state.failedById[videoId]).toBe('temp');
    expect(result.current.state.uploadedById[photoId]?.serverId).toBe(`srv-${photoId}`);

    await act(async () => {
      await result.current.retryFailed();
    });

    expect(Object.keys(result.current.state.failedById)).toHaveLength(0);
    expect(result.current.state.uploadedById[videoId]?.serverId).toBe(`srv-${videoId}`);
  });

  it('blocks unsupported uri schemes and marks them as failed', async () => {
    const p1 = createLocalMediaItem({ kind: 'photo', localUri: 'ph://abc', meta: { kind: 'photo', uri: 'ph://abc' } });
    const v1 = createLocalMediaItem({ kind: 'video', localUri: 'content://xyz', meta: { kind: 'video', uri: 'content://xyz' } });
    const state: ListingWizardState = {
      ...initialListingWizardState,
      stepIndex: 6,
      draft: {
        ...initialListingWizardState.draft,
        photoIds: [p1.id],
        videoIds: [v1.id],
        mediaById: {
          [p1.id]: p1,
          [v1.id]: v1,
        },
      },
    };

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <LinguiProvider>
        <CreateListingFlowProvider initialWizardState={state}>{children}</CreateListingFlowProvider>
      </LinguiProvider>
    );

    const { result } = renderHook(
      () =>
        usePublishListing({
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
});

