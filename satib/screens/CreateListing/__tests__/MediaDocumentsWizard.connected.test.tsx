import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { createLocalMediaItem, type ListingWizardDraft } from '@/features/listing-wizard';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { MediaDocumentsWizard } from '../components/MediaDocumentsWizard/connected';
import { listingStep3Copy as copy } from './fixtures/createListingStep3Copy';

jest.mock('@/hooks/useMediaPicker', () => ({
  useMediaPicker: () => ({
    isPicking: false,
    pickPhotosFromGallery: async () => null,
    takePhotoFromCamera: async () => null,
    pickVideoFromGallery: async () => null,
    takeVideoFromCamera: async () => null,
  }),
}));

describe('MediaDocumentsWizard', () => {
  it('renders empty state', () => {
    const { getByTestId } = renderWithRestyle(
      <LinguiProvider>
        <MediaDocumentsWizard
          photoIds={[]}
          videoIds={[]}
          mediaById={{}}
          onAddPhotos={() => undefined}
          onRemovePhotoAt={() => undefined}
          onReorderPhotos={() => undefined}
          onAddVideo={() => undefined}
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
          onAddPhotos={() => undefined}
          onRemovePhotoAt={onRemovePhotoAt}
          onReorderPhotos={() => undefined}
          onAddVideo={() => undefined}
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
          onAddPhotos={() => undefined}
          onRemovePhotoAt={() => undefined}
          onReorderPhotos={onReorderPhotos}
          onAddVideo={() => undefined}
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
});

