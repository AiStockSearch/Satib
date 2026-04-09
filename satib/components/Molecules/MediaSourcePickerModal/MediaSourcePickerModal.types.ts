export type MediaSourceKind = 'photo' | 'video';

export type MediaSourcePickerCopy = {
  closeLabel: string;
  cameraLabel: string;
  galleryLabel: string;
  videoCameraLabel: string;
  videoGalleryLabel: string;
};

export type MediaSourcePickerModalVm = {
  visible: boolean;
  kind: MediaSourceKind;
};

export type MediaSourcePickerModalProps = {
  copy: MediaSourcePickerCopy;
  sourceModal: MediaSourcePickerModalVm;
  onClose: () => void;
  onPickPhotoCamera?: () => void;
  onPickPhotoGallery?: () => void;
  onPickVideoCamera?: () => void;
  onPickVideoGallery?: () => void;
  testIDPrefix?: string;
  disabled?: boolean;
};

