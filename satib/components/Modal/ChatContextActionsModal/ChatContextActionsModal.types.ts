import type { ComponentProps, ReactNode } from 'react';
import type { ImageSourcePropType } from 'react-native';
import type { SymbolView } from 'expo-symbols';

export type ChatContextLeadingType = 'avatar' | 'listing' | 'icon';

export type ChatContextActionItem = {
  id: string;
  label: string;
  iconName?: ComponentProps<typeof SymbolView>['name'];
  iconTintColor?: string;
  trailingText?: string;
  leadingType?: ChatContextLeadingType;
  leadingImageSource?: ImageSourcePropType;
  leadingAvatarText?: string;
  leading?: ReactNode;
};

export type ChatContextActionsModalScreenProps = {
  visible: boolean;
  items: ChatContextActionItem[];
  onClose: () => void;
  onSelect: (id: string) => void;
};

export type ChatContextActionsModalProps = {
  visible: boolean;
  items: ChatContextActionItem[];
  onClose: () => void;
  onSelect: (id: string) => void;
};
