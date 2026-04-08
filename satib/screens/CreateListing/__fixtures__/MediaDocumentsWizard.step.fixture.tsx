/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { createLocalMediaItem, type ListingWizardDraft } from '@/features/listing-wizard';

import { MediaDocumentsWizard } from '../components/MediaDocumentsWizard';

const photo1 = createLocalMediaItem({
  kind: 'photo',
  localUri: 'file://photo1.jpg',
  meta: { kind: 'photo', uri: 'file://photo1.jpg', width: 400, height: 400, mimeType: 'image/jpeg', sizeBytes: 123 },
});
const photo2 = createLocalMediaItem({
  kind: 'photo',
  localUri: 'file://photo2.jpg',
  meta: { kind: 'photo', uri: 'file://photo2.jpg', width: 400, height: 400, mimeType: 'image/jpeg', sizeBytes: 123 },
});
const photo3 = createLocalMediaItem({
  kind: 'photo',
  localUri: 'file://photo3.jpg',
  meta: { kind: 'photo', uri: 'file://photo3.jpg', width: 400, height: 400, mimeType: 'image/jpeg', sizeBytes: 123 },
});
const video1 = createLocalMediaItem({
  kind: 'video',
  localUri: 'file://video1.mp4',
  meta: { kind: 'video', uri: 'file://video1.mp4', mimeType: 'video/mp4', durationMs: 65000 },
});

const mediaById: ListingWizardDraft['mediaById'] = {
  [photo1.id]: photo1,
  [photo2.id]: photo2,
  [photo3.id]: photo3,
  [video1.id]: video1,
};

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

export default {
  Empty: () => (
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
  ),
  WithMedia: () => (
    <MediaDocumentsWizard
      photoIds={[photo1.id, photo2.id, photo3.id]}
      videoIds={[video1.id]}
      mediaById={mediaById}
      onAddPhotos={() => undefined}
      onRemovePhotoAt={() => undefined}
      onReorderPhotos={() => undefined}
      onAddVideo={() => undefined}
      onRemoveVideoAt={() => undefined}
      copy={copy}
    />
  ),
};

