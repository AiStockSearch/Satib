import type { ComponentProps } from 'react';
import type { SymbolView } from 'expo-symbols';

export type PromotionItem = {
  id: string;
  title: string;
  statusText: string;
  statusColor?: string;
  iconName: ComponentProps<typeof SymbolView>['name'];
  iconColor: string;
  iconBg: string;
};

export type ActivePromotionsModalScreenProps = {
  visible: boolean;
  title: string;
  closeLabel: string;
  onClose: () => void;
  items: PromotionItem[];
};

export type ActivePromotionsModalProps = ActivePromotionsModalScreenProps;
