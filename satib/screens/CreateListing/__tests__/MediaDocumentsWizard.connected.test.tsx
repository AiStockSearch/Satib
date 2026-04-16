import { fireEvent, waitFor } from '@testing-library/react-native';

import { createLocalMediaItem, type ListingWizardDraft } from '@/features/listing-wizard';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { createMediaPolicy } from '../domain/mediaPolicy';

import { MediaDocumentsWizard } from '../components/MediaDocumentsWizard/connected';
import { listingStep3Copy as copy } from './fixtures/createListingStep3Copy';

const mockUseMediaPicker = jest.fn();
const mockShowBriefHintToast = jest.fn();
const mockUiLogWarn = jest.fn();

jest.mock('@/hooks/useMediaPicker', () => ({
  useMediaPicker: (...args: unknown[]) => mockUseMediaPicker(...args),
}));

jest.mock('@/components/Molecules/BriefHintToast/briefHintToast', () => ({
  showBriefHintToast: (...args: unknown[]) => mockShowBriefHintToast(...args),
}));

jest.mock('@/core/logger', () => ({
  uiLogWarn: (...args: unknown[]) => mockUiLogWarn(...args),
}));

describe('MediaDocumentsWizard', () => {
  beforeEach(() => {
    mockShowBriefHintToast.mockReset();
    mockUiLogWarn.mockReset();
    mockUseMediaPicker.mockReturnValue({
      isPicking: false,
      pickPhotosFromGallery: async () => null,
      takePhotoFromCamera: async () => null,
      pickVideoFromGallery: async () => null,
      takeVideoFromCamera: async () => null,
    });
  });

  it('renders empty state', () => {
    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <MediaDocumentsWizard
          photoIds={[]}
          videoIds={[]}
          mediaById={{}}
          mediaPolicy={createMediaPolicy({ categorySlug: 'auto' })}
          onAddPhotos={() => undefined}
          onRemovePhotoAt={() => undefined}
          onReorderPhotos={() => undefined}
          onAddVideo={() => ({ ok: true })}
          onRemoveVideoAt={() => undefined}
          copy={copy}
        />
      </LinguiProvider>,
    );

    expect(getByTestId('listing-wizard-step3-root')).toBeTruthy();
    expect(getByTestId('listing-wizard-step3-pick-photos')).toBeTruthy();
    expect(getByTestId('listing-wizard-step3-pick-videos')).toBeTruthy();
  });

  it('calls remove photo when remove pressed', () => {
    const onRemovePhotoAt = jest.fn();
    const p1 = createLocalMediaItem({ kind: 'photo', localUri: 'file://a.jpg', meta: { kind: 'photo', uri: 'file://a.jpg' } });
    const mediaById: ListingWizardDraft['mediaById'] = { [p1.id]: p1 };
    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <MediaDocumentsWizard
          photoIds={[p1.id]}
          videoIds={[]}
          mediaById={mediaById}
          mediaPolicy={createMediaPolicy({ categorySlug: 'auto' })}
          onAddPhotos={() => undefined}
          onRemovePhotoAt={onRemovePhotoAt}
          onReorderPhotos={() => undefined}
          onAddVideo={() => ({ ok: true })}
          onRemoveVideoAt={() => undefined}
          copy={copy}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('listing-wizard-step3-photo-remove-0'));
    expect(onRemovePhotoAt).toHaveBeenCalledWith(0);
  });

  it('does not include empty placeholder in reorder callback', () => {
    const onReorderPhotos = jest.fn();
    const p1 = createLocalMediaItem({ kind: 'photo', localUri: 'file://a.jpg', meta: { kind: 'photo', uri: 'file://a.jpg' } });
    const p2 = createLocalMediaItem({ kind: 'photo', localUri: 'file://b.jpg', meta: { kind: 'photo', uri: 'file://b.jpg' } });
    const mediaById: ListingWizardDraft['mediaById'] = { [p1.id]: p1, [p2.id]: p2 };

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <MediaDocumentsWizard
          photoIds={[p1.id, p2.id]}
          videoIds={[]}
          mediaById={mediaById}
          mediaPolicy={createMediaPolicy({ categorySlug: 'auto' })}
          onAddPhotos={() => undefined}
          onRemovePhotoAt={() => undefined}
          onReorderPhotos={onReorderPhotos}
          onAddVideo={() => ({ ok: true })}
          onRemoveVideoAt={() => undefined}
          copy={copy}
        />
      </LinguiProvider>,
    );

    const list = getByTestId('listing-wizard-step3-photos-draggable');
    fireEvent(list, 'onDragEnd', {
      data: [
        { kind: 'tile', tile: { id: p2.id, index: 0, uri: 'file://b.jpg', accessibilityLabel: '' } },
        { kind: 'add' },
        { kind: 'tile', tile: { id: p1.id, index: 1, uri: 'file://a.jpg', accessibilityLabel: '' } },
      ],
    });

    expect(onReorderPhotos).toHaveBeenCalledWith([p2.id, p1.id]);
  });

  it('hides video pick block when policy disables video', () => {
    const { queryByTestId } = renderWithRestyle(
      <LinguiProvider>
        <MediaDocumentsWizard
          photoIds={[]}
          videoIds={[]}
          mediaById={{}}
          mediaPolicy={createMediaPolicy({ categorySlug: 'electronics' })}
          onAddPhotos={() => undefined}
          onRemovePhotoAt={() => undefined}
          onReorderPhotos={() => undefined}
          onAddVideo={() => ({ ok: true })}
          onRemoveVideoAt={() => undefined}
          copy={copy}
        />
      </LinguiProvider>,
    );

    expect(queryByTestId('listing-wizard-step3-pick-videos')).toBeNull();
  });

  it('keeps existing republish video visible/removable while add actions are hidden when policy disables video', () => {
    const onRemoveVideoAt = jest.fn();
    const video = createLocalMediaItem({
      kind: 'video',
      localUri: 'https://cdn.example.com/old-video.mp4',
      meta: { kind: 'video', uri: 'https://cdn.example.com/old-video.mp4', durationMs: 10_000 },
    });
    const mediaById: ListingWizardDraft['mediaById'] = { [video.id]: video };

    const { getByTestId, queryByTestId } = renderWithRestyle(
      <LinguiProvider>
        <MediaDocumentsWizard
          photoIds={[]}
          videoIds={[video.id]}
          mediaById={mediaById}
          mediaPolicy={createMediaPolicy({ categorySlug: 'electronics' })}
          onAddPhotos={() => undefined}
          onRemovePhotoAt={() => undefined}
          onReorderPhotos={() => undefined}
          onAddVideo={() => ({ ok: true })}
          onRemoveVideoAt={onRemoveVideoAt}
          copy={copy}
        />
      </LinguiProvider>,
    );

    expect(getByTestId('listing-wizard-step3-videos-list')).toBeTruthy();
    expect(getByTestId('listing-wizard-step3-video-0')).toBeTruthy();
    expect(queryByTestId('listing-wizard-step3-add-video')).toBeNull();
    expect(queryByTestId('listing-wizard-step3-pick-videos')).toBeNull();

    fireEvent.press(getByTestId('listing-wizard-step3-video-remove-0'));
    expect(onRemoveVideoAt).toHaveBeenCalledWith(0);
  });

  it('uses policy max video duration for picker', () => {
    renderWithRestyle(
      <LinguiProvider>
        <MediaDocumentsWizard
          photoIds={[]}
          videoIds={[]}
          mediaById={{}}
          mediaPolicy={createMediaPolicy({ categorySlug: 'auto' })}
          onAddPhotos={() => undefined}
          onRemovePhotoAt={() => undefined}
          onReorderPhotos={() => undefined}
          onAddVideo={() => ({ ok: true })}
          onRemoveVideoAt={() => undefined}
          copy={copy}
        />
      </LinguiProvider>,
    );

    expect(mockUseMediaPicker).toHaveBeenCalledWith(
      expect.objectContaining({ maxVideoDurationSec: 60 }),
    );
  });

  it('hides add-video control when maxCount is reached', () => {
    const video = createLocalMediaItem({
      kind: 'video',
      localUri: 'file://v1.mp4',
      meta: { kind: 'video', uri: 'file://v1.mp4', durationMs: 10_000 },
    });
    const mediaById: ListingWizardDraft['mediaById'] = { [video.id]: video };

    const { queryByTestId } = renderWithRestyle(
      <LinguiProvider>
        <MediaDocumentsWizard
          photoIds={[]}
          videoIds={[video.id]}
          mediaById={mediaById}
          mediaPolicy={createMediaPolicy({ categorySlug: 'auto' })}
          onAddPhotos={() => undefined}
          onRemovePhotoAt={() => undefined}
          onReorderPhotos={() => undefined}
          onAddVideo={() => ({ ok: true })}
          onRemoveVideoAt={() => undefined}
          copy={copy}
        />
      </LinguiProvider>,
    );

    expect(queryByTestId('listing-wizard-step3-videos-list')).toBeTruthy();
    expect(queryByTestId('listing-wizard-step3-add-video')).toBeNull();
  });

  it.each([
    { reason: 'video_not_allowed' as const, expectedToast: 'Для этой категории нельзя добавлять видео' },
    { reason: 'video_limit_reached' as const, expectedToast: 'Можно добавить только одно видео' },
    { reason: 'video_too_long' as const, expectedToast: 'Длительность видео не должна превышать 60 секунд' },
  ])('shows policy toast when video add is rejected: $reason', async ({ reason, expectedToast }) => {
    mockUseMediaPicker.mockReturnValue({
      isPicking: false,
      pickPhotosFromGallery: async () => null,
      takePhotoFromCamera: async () => null,
      pickVideoFromGallery: async () => ({
        uris: ['file://video.mp4'],
        metaByUri: {
          'file://video.mp4': {
            kind: 'video',
            uri: 'file://video.mp4',
            durationMs: reason === 'video_too_long' ? 61_000 : 10_000,
          },
        },
      }),
      takeVideoFromCamera: async () => null,
    });

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <MediaDocumentsWizard
          photoIds={[]}
          videoIds={[]}
          mediaById={{}}
          mediaPolicy={createMediaPolicy({ categorySlug: 'auto' })}
          onAddPhotos={() => undefined}
          onRemovePhotoAt={() => undefined}
          onReorderPhotos={() => undefined}
          onAddVideo={() => ({ ok: false, reason })}
          onRemoveVideoAt={() => undefined}
          copy={copy}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('listing-wizard-step3-pick-videos'));
    fireEvent.press(getByTestId('listing-wizard-step3-source.video.gallery'));

    await waitFor(() => {
      expect(mockShowBriefHintToast).toHaveBeenCalledWith(expectedToast);
    });
  });

  it('shows generic toast and warning log when picker returns malformed video payload', async () => {
    mockUseMediaPicker.mockReturnValue({
      isPicking: false,
      pickPhotosFromGallery: async () => null,
      takePhotoFromCamera: async () => null,
      pickVideoFromGallery: async () => ({ uris: [], metaByUri: {} }),
      takeVideoFromCamera: async () => null,
    });

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <MediaDocumentsWizard
          photoIds={[]}
          videoIds={[]}
          mediaById={{}}
          mediaPolicy={createMediaPolicy({ categorySlug: 'auto' })}
          onAddPhotos={() => undefined}
          onRemovePhotoAt={() => undefined}
          onReorderPhotos={() => undefined}
          onAddVideo={() => ({ ok: true })}
          onRemoveVideoAt={() => undefined}
          copy={copy}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('listing-wizard-step3-pick-videos'));
    fireEvent.press(getByTestId('listing-wizard-step3-source.video.gallery'));

    await waitFor(() => {
      expect(mockShowBriefHintToast).toHaveBeenCalledWith('Не удалось обработать выбранное видео');
      expect(mockUiLogWarn).toHaveBeenCalled();
    });
  });

  it('does not show toast/log when gallery video pick is cancelled', async () => {
    mockUseMediaPicker.mockReturnValue({
      isPicking: false,
      pickPhotosFromGallery: async () => null,
      takePhotoFromCamera: async () => null,
      pickVideoFromGallery: async () => null,
      takeVideoFromCamera: async () => null,
    });

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <MediaDocumentsWizard
          photoIds={[]}
          videoIds={[]}
          mediaById={{}}
          mediaPolicy={createMediaPolicy({ categorySlug: 'auto' })}
          onAddPhotos={() => undefined}
          onRemovePhotoAt={() => undefined}
          onReorderPhotos={() => undefined}
          onAddVideo={() => ({ ok: true })}
          onRemoveVideoAt={() => undefined}
          copy={copy}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('listing-wizard-step3-pick-videos'));
    fireEvent.press(getByTestId('listing-wizard-step3-source.video.gallery'));

    await waitFor(() => {
      expect(mockShowBriefHintToast).not.toHaveBeenCalled();
      expect(mockUiLogWarn).not.toHaveBeenCalled();
    });
  });

  it('does not show toast/log when camera video pick is cancelled', async () => {
    mockUseMediaPicker.mockReturnValue({
      isPicking: false,
      pickPhotosFromGallery: async () => null,
      takePhotoFromCamera: async () => null,
      pickVideoFromGallery: async () => null,
      takeVideoFromCamera: async () => null,
    });

    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <MediaDocumentsWizard
          photoIds={[]}
          videoIds={[]}
          mediaById={{}}
          mediaPolicy={createMediaPolicy({ categorySlug: 'auto' })}
          onAddPhotos={() => undefined}
          onRemovePhotoAt={() => undefined}
          onReorderPhotos={() => undefined}
          onAddVideo={() => ({ ok: true })}
          onRemoveVideoAt={() => undefined}
          copy={copy}
        />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('listing-wizard-step3-pick-videos'));
    fireEvent.press(getByTestId('listing-wizard-step3-source.video.camera'));

    await waitFor(() => {
      expect(mockShowBriefHintToast).not.toHaveBeenCalled();
      expect(mockUiLogWarn).not.toHaveBeenCalled();
    });
  });
});

