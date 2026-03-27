export type PromotionItem = {
  id: string;
  title: string;
  statusText: string;
  amountText?: string;
  statusColor?: string;
  iconName?: string;
  iconColor: string;
  iconBg: string;
  disabled?: boolean;
  disabledOpacity?: number;
  dangerOutline?: boolean;
  disabledReason?: string;
};

export type ActivePromotionsModalScreenProps = {
  visible: boolean;
  title: string;
  closeLabel: string;
  showCloseButton?: boolean;
  onClose: () => void;
  items: PromotionItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onSelectItem?: (promotionId: string) => void;
};

export type ActivePromotionsModalProps = Omit<ActivePromotionsModalScreenProps, 'closeLabel'> & {
  closeLabel?: string;
};
