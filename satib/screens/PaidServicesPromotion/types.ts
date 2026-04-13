import type { PromotionDraft, PromotionServiceFlags } from '@/screens/PaidServices/domain/promotionDraft';

export type PromotionServiceKey = keyof PromotionServiceFlags;

export type PaidServicesPromotionServiceRowVm = {
  key: PromotionServiceKey;
  title: string;
  priceLabel?: string;
  enabled: boolean;
};

export type PaidServicesPromotionViewProps = {
  screenBg: string;
  title: string;
  /** Подпись под шагом 1 степпера (макет: «Шаг 1: …»). */
  step1Subtitle: string;
  servicesTitle: string;
  appliedServicesTitle: string;
  previewTitle: string;
  topDaysLabel: string;
  topDaysValueLabel: string;
  topDaysModalTitle: string;
  topDaysConfirmLabel: string;
  nextLabel: string;
  canProceed: boolean;
  draft: PromotionDraft;
  serviceRows: PaidServicesPromotionServiceRowVm[];
  appliedServicesLines: string[];
  topDayChoices: readonly number[];
  selectedTopDays?: number;
  isTopDaysModalVisible: boolean;
  onPressBack: () => void;
  onToggleService: (key: PromotionServiceKey, enabled: boolean) => void;
  onOpenTopDaysModal: () => void;
  onSelectTopDaysChoice: (days: number) => void;
  onConfirmTopDays: () => void;
  onCloseTopDaysModal: () => void;
  onPressNext: () => void;
};
