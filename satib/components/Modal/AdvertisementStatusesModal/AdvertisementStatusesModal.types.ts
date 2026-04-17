export type AdvertisementStatusStatItem = {
  id: string;
  label: string;
  count: number;
  /** false — без числа справа (например строка «Сбросить»). */
  showCount?: boolean;
};

export type AdvertisementStatusesModalScreenProps = {
  visible: boolean;
  selectedId?: string;
  closeLabel?: string;
  showCloseButton?: boolean;
  onClose: () => void;
  items: AdvertisementStatusStatItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onSelect: (id: string) => void;
};

export type AdvertisementStatusesModalProps = {
  visible: boolean;
  selectedId?: string;
  closeLabel?: string;
  showCloseButton?: boolean;
  onClose: () => void;
  items: AdvertisementStatusStatItem[];
  isLoading?: boolean;
  errorText?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  retryLabel?: string;
  onRetry?: () => void;
  onSelect: (id: string) => void;
};
