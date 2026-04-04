import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';

export type StatusModalIconType = 'success' | 'mail' | 'error' | 'caution' | 'info';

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
  /** По умолчанию подбирается в `StatusModalConnected` от `iconType`. */
  primaryButtonVariant?: CtaButtonVariant;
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
  primaryButtonVariant?: CtaButtonVariant;
};
