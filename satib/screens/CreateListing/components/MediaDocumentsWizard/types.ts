import type { LocalMediaItemId, ListingWizardDraft, ListingWizardMediaMeta } from '@/features/listing-wizard';

export type MediaDocumentsWizardCopy = {
  title: string;
  hint: string;
  photosPickLabel: string;
  photosPickHint: string;
  videoPickLabel: string;
  videoPickHint: string;
  closeLabel: string;
  cameraLabel: string;
  galleryLabel: string;
  videoCameraLabel: string;
  videoGalleryLabel: string;
  removeLabel: string;
  compressingLabel: string;
};

export type MediaDocumentsWizardProps = {
  photoIds: LocalMediaItemId[];
  videoIds: LocalMediaItemId[];
  mediaById: ListingWizardDraft['mediaById'];
  onAddPhotos: (uris: string[], metaByUri: Record<string, ListingWizardMediaMeta>) => void;
  onRemovePhotoAt: (index: number) => void;
  onReorderPhotos: (ids: LocalMediaItemId[]) => void;
  onAddVideo: (uri: string, meta: ListingWizardMediaMeta) => void;
  onRemoveVideoAt: (index: number) => void;
  copy: MediaDocumentsWizardCopy;
};

export type MediaDocumentsWizardViewStyles = {
  scrollContent: object;
  root: object;
  hint: object;
  dashedCard: object;
  dashedCardFill: object;
  dashedTitle: object;
  dashedTitleGrid: object;
  dashedSub: object;
  gridWrap: object;
  gridContent: object;
  gridItem: object;
  gridItemImage: object;
  gridItemRemove: object;
  gridItemRemoveText: object;
  sectionTitle: object;
  videoList: object;
  videoRow: object;
  videoRowLabel: object;
  modalBackdrop: object;
  modalCard: object;
  modalCloseRow: object;
  modalCloseText: object;
  modalAction: object;
};

export type MediaDocumentsWizardSourceKind = 'photo' | 'video';

export type MediaDocumentsWizardSourceModalVm = {
  visible: boolean;
  kind: MediaDocumentsWizardSourceKind;
};

export type MediaDocumentsWizardPhotoTileVm = {
  id: LocalMediaItemId;
  index: number;
  uri: string;
  accessibilityLabel: string;
};

export type MediaDocumentsWizardVideoRowVm = {
  id: LocalMediaItemId;
  index: number;
  label: string;
};

export type MediaDocumentsWizardViewProps = {
  styles: MediaDocumentsWizardViewStyles;
  copy: MediaDocumentsWizardCopy;

  isPicking: boolean;
  photoTiles: MediaDocumentsWizardPhotoTileVm[];
  videoRows: MediaDocumentsWizardVideoRowVm[];

  sourceModal: MediaDocumentsWizardSourceModalVm;
  onOpenSourceModal: (kind: MediaDocumentsWizardSourceKind) => void;
  onCloseSourceModal: () => void;

  onRemovePhotoAt: (index: number) => void;
  onReorderPhotos: (ids: LocalMediaItemId[]) => void;

  onRemoveVideoAt: (index: number) => void;

  onPickPhotoCamera: () => void;
  onPickPhotoGallery: () => void;
  onPickVideoCamera: () => void;
  onPickVideoGallery: () => void;
};

