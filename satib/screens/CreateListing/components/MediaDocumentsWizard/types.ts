import type { LocalMediaItemId, ListingWizardDraft, ListingWizardMediaMeta } from '@/features/listing-wizard';
import type { ImageStyle, TextStyle, ViewStyle } from 'react-native';
import type { MediaPolicy } from '../../domain/mediaPolicy';
import type { AddVideoResult } from '../../hooks/useListingWizardMedia';

export type MediaDocumentsWizardCopy = {
  title: string;
  hint: string;
  photosPickLabel: string;
  photosPickHint: string;
  addPhotoTileTitleLines: [string, string];
  videoPickLabel: string;
  videoPickHint: string;
  addVideoTileTitleLines: [string, string];
  closeLabel: string;
  cameraLabel: string;
  galleryLabel: string;
  videoCameraLabel: string;
  videoGalleryLabel: string;
  removeLabel: string;
  compressingLabel: string;
  coverBadgeLabel: string;
};

export type MediaDocumentsWizardProps = {
  photoIds: LocalMediaItemId[];
  videoIds: LocalMediaItemId[];
  mediaById: ListingWizardDraft['mediaById'];
  mediaPolicy: MediaPolicy;
  onAddPhotos: (uris: string[], metaByUri: Record<string, ListingWizardMediaMeta>) => void;
  onRemovePhotoAt: (index: number) => void;
  onReorderPhotos: (ids: LocalMediaItemId[]) => void;
  onAddVideo: (uri: string, meta: ListingWizardMediaMeta) => AddVideoResult;
  onRemoveVideoAt: (index: number) => void;
  copy: MediaDocumentsWizardCopy;
};

export type MediaDocumentsWizardViewStyles = {
  scrollContent: ViewStyle;
  root: ViewStyle;
  title: TextStyle;
  hint: TextStyle;
  dashedCard: ViewStyle;
  dashedCardVideo: ViewStyle;
  dashedCardFill: ViewStyle;
  dashedTitle: TextStyle;
  dashedTitleGrid: TextStyle;
  dashedSub: TextStyle;
  gridWrap: ViewStyle;
  gridContent: ViewStyle;
  gridItem: ViewStyle;
  gridItemImage: ImageStyle;
  gridItemCoverInset: ViewStyle;
  gridItemCoverImage: ImageStyle;
  gridItemRemove: ViewStyle;
  gridItemRemoveIcon: TextStyle;
  gridItemCoverBadge: ViewStyle;
  gridItemCoverBadgeText: TextStyle;
  gridItemRemoveText: TextStyle;
  gridAddTile: ViewStyle;
  gridAddIconCircle: ViewStyle;
  gridAddText: TextStyle;
  sectionTitle: TextStyle;
  videoList: ViewStyle;
  videoListCard: ViewStyle;
  videoRow: ViewStyle;
  videoRowLabel: TextStyle;
  modalBackdrop: ViewStyle;
  modalCard: ViewStyle;
  modalCloseRow: ViewStyle;
  modalCloseText: TextStyle;
  modalAction: ViewStyle;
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

export type MediaDocumentsWizardPhotoGridItemVm =
  | { kind: 'tile'; tile: MediaDocumentsWizardPhotoTileVm }
  | { kind: 'add' };

export type MediaDocumentsWizardVideoRowVm = {
  id: LocalMediaItemId;
  index: number;
  label: string;
};

export type MediaDocumentsWizardVideoListItemVm =
  | { kind: 'row'; row: MediaDocumentsWizardVideoRowVm }
  | { kind: 'add' };

export type MediaDocumentsWizardViewProps = {
  styles: MediaDocumentsWizardViewStyles;
  copy: MediaDocumentsWizardCopy;

  isPicking: boolean;
  isVideoSectionVisible: boolean;
  isVideoAddEnabled: boolean;
  photoGridItems: MediaDocumentsWizardPhotoGridItemVm[];
  videoListItems: MediaDocumentsWizardVideoListItemVm[];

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

