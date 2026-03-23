import type { ComponentProps } from 'react';
import type { SymbolView } from 'expo-symbols';

export type ListingActionItem = {
  id: string;
  label: string;
  iconName: ComponentProps<typeof SymbolView>['name'];
  iconColor?: string;
  textColor?: string;
};

export type ListingActionsModalScreenProps = {
  visible: boolean;
  onClose: () => void;
  items: ListingActionItem[];
  onSelect: (id: string) => void;
};

export type ListingActionsModalProps = {
  visible: boolean;
  onClose: () => void;
  items: ListingActionItem[];
  onSelect: (id: string) => void;
};
