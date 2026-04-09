export type AvatarUploadProps = {
  size?: number;
  initialUri?: string | null;
  testID?: string;
  onUriChange?: (uri: string | null, meta?: { assetId?: string }) => void | Promise<void>;
};

export type AvatarUploadViewProps = {
  size: number;
  uri: string | null;
  isPicking: boolean;
  isSourceModalVisible: boolean;
  testID: string;
  overlayBg: string;
  bg: string;
  ring: string;
  overlaySvgXml: string;
  onPressOverlay: () => void;
  onCloseSourceModal: () => void;
  onPickFromCamera: () => void;
  onPickFromGallery: () => void;
};

