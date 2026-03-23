export type PromotionItem = {
  id: string;
  title: string;
  statusText: string;
  statusColor?: string;
  iconName?: string;
  iconColor: string;
  iconBg: string;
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
};

export type ActivePromotionsModalProps = Omit<ActivePromotionsModalScreenProps, 'closeLabel'> & {
  closeLabel?: string;
};
