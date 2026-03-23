import type { ImageSourcePropType } from 'react-native';
import type { ReactNode } from 'react';

export type ModalHeaderProps = {
  title: string;
  subtitle?: string;
  showCloseButton?: boolean;
  closeLabel?: string;
  onClose?: () => void;
  testIDPrefix?: string;
};

export type ModalButtonSize = 'sm' | 'md';
export type ModalButtonVariant = 'primary' | 'secondary' | 'destructive' | 'ghost';

export type ModalButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  size?: ModalButtonSize;
  variant?: ModalButtonVariant;
  fullWidth?: boolean;
  testID?: string;
};

export type ModalStateKind = 'empty' | 'error' | 'loading';

export type ModalStateProps = {
  kind: ModalStateKind;
  title?: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
  testIDPrefix?: string;
};

export type ModalOptionLeadingType = 'none' | 'icon' | 'avatar' | 'image';

export type ModalOptionLeading =
  | { type: 'none' }
  | { type: 'icon'; icon: ReactNode }
  | { type: 'avatar'; avatarText?: string; avatarImage?: ImageSourcePropType }
  | { type: 'image'; image: ImageSourcePropType };

export type ModalOptionItem = {
  id: string;
  label: string;
  subtitle?: string;
  trailingText?: string;
  trailingCount?: number;
  disabled?: boolean;
  destructive?: boolean;
  leading?: ModalOptionLeading;
};
