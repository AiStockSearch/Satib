export type StatusModalIconType = 'success' | 'mail';

export type StatusModalScreenProps = {
  visible: boolean;
  title: string;
  description: string;
  detailsText?: string;
  buttonLabel: string;
  onClose: () => void;
  secondaryButtonLabel?: string;
  onSecondaryPress?: () => void;
  iconType: StatusModalIconType;
  accentColor: string;
  testIDPrefix: string;
  highlightedText?: string;
};

export type StatusModalProps = {
  visible: boolean;
  title: string;
  description: string;
  detailsText?: string;
  buttonLabel: string;
  onClose: () => void;
  secondaryButtonLabel?: string;
  onSecondaryPress?: () => void;
  iconType?: StatusModalIconType;
  accentColor?: string;
  testIDPrefix?: string;
  highlightedText?: string;
};
