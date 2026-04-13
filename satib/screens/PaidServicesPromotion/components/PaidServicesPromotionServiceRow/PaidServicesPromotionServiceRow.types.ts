import type { PaidServicesPromotionServiceRowVm } from '@/screens/PaidServicesPromotion/types';

export type PaidServicesPromotionServiceRowProps = {
  row: PaidServicesPromotionServiceRowVm;
  onToggle: (enabled: boolean) => void;
};
