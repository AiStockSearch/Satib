import type { ReactNode } from 'react';
import type { ImageSourcePropType } from 'react-native';

export type ChatContextLeadingType = 'avatar' | 'listing' | 'icon';

export type ChatContextActionItem = {
  id: string;
  label: string;
  iconName?: string;
  iconTintColor?: string;
  trailingText?: string;
  leadingType?: ChatContextLeadingType;
  leadingImageSource?: ImageSourcePropType;
  leadingAvatarText?: string;
  leading?: ReactNode;
};

export type ChatContextActionsModalScreenProps = {
  visible: boolean;
  closeLabel?: string;
  showCloseButton?: boolean;
  items: ChatContextActionItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onClose: () => void;
  onSelect: (id: string) => void;
};

export type ChatContextActionsModalProps = {
  visible: boolean;
  closeLabel?: string;
  showCloseButton?: boolean;
  items: ChatContextActionItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onClose: () => void;
  onSelect: (id: string) => void;
};
