import type {
  PaidServicesPromotionServiceRowVm,
  PromotionServiceKey,
} from '@/screens/PaidServicesPromotion/types';

export type PaidServicesPromotionServicesSectionProps = {
  sectionTitle: string;
  serviceRows: PaidServicesPromotionServiceRowVm[];
  topDaysLabel: string;
  topDaysValueLabel: string;
  topTierHintMessage: string;
  onToggleService: (key: PromotionServiceKey, enabled: boolean) => void;
  onOpenTopDaysModal: () => void;
};
