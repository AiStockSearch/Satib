export type GeoPermissionModalProps = {
  visible: boolean;
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  onAllow: () => void;
  onSkip: () => void;
  onClose: () => void;
  loading?: boolean;
  testIDPrefix?: string;
};

