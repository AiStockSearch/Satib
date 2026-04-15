import type { MediaDocumentsWizardCopy } from '../components/MediaDocumentsWizard/types';

export const listingStep3Copy: MediaDocumentsWizardCopy = {
  title: 'Фотографии',
  hint: 'Первое фото будет на обложке объявления. Перетащите, чтобы изменить порядок',
  photosPickLabel: 'Выберите минимум 1 фото',
  photosPickHint: 'Минимальный размер 200×200, форматы .jpeg.jpg.heic.png, до 20 МБ',
  addPhotoTileTitleLines: ['Добавить', 'фото'],
  videoPickLabel: 'Добавьте видеообзор',
  videoPickHint: 'MP4 · до 67 сек · до 1080p · автооптимизация',
  addVideoTileTitleLines: ['Добавить', 'видео'],
  closeLabel: 'Закрыть',
  cameraLabel: 'Камера',
  galleryLabel: 'Библиотека фотографий',
  videoCameraLabel: 'Камера',
  videoGalleryLabel: 'Галерея видео',
  removeLabel: 'Удалить',
  compressingLabel: 'Обработка…',
  coverBadgeLabel: 'Обложка',
};

export default listingStep3Copy;
