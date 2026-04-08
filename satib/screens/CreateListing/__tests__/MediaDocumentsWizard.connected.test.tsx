import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { createLocalMediaItem, type ListingWizardDraft } from '@/features/listing-wizard';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { MediaDocumentsWizard } from '../components/MediaDocumentsWizard/connected';

jest.mock('@/hooks/useMediaPicker', () => ({
  useMediaPicker: () => ({
    isPicking: false,
    pickPhotosFromGallery: async () => null,
    takePhotoFromCamera: async () => null,
    pickVideoFromGallery: async () => null,
    takeVideoFromCamera: async () => null,
  }),
}));

const copy = {
  title: 'Фотографии',
  hint: 'Первое фото будет на обложке объявления. Перетащите, чтобы изменить порядок',
  photosPickLabel: 'Выберите минимум 3 фото',
  photosPickHint: 'Минимальный размер 200×200, форматы .jpeg.jpg.heic.png, до 20 МБ',
  videoPickLabel: 'Добавьте видеообзор',
  videoPickHint: 'MP4 · до 67 сек · до 1080p · автооптимизация',
  closeLabel: 'Закрыть',
  cameraLabel: 'Камера',
  galleryLabel: 'Библиотека фотографий',
  videoCameraLabel: 'Камера',
  videoGalleryLabel: 'Галерея видео',
  removeLabel: 'Удалить',
  compressingLabel: 'Обработка…',
};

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
});

