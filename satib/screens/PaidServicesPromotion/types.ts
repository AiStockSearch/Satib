import type { PromotionDraft, PromotionServiceFlags } from '@/screens/PaidServices/domain/promotionDraft';

export type PromotionServiceKey = keyof PromotionServiceFlags;

export type PaidServicesPromotionServiceRowVm = {
  key: PromotionServiceKey;
  title: string;
  priceLabel?: string;
  /** Подзаголовок под основной строкой (референс). */
  description: string;
  /** Компактный pill рядом с заголовком (например Reels). */
  badgeLabel?: string;
  enabled: boolean;
};

/** Одна карточка выбора в модалке «дней в топе». */
export type PaidServicesTopDaysModalOptionVm = {
  days: number;
  durationLabel: string;
  costCaptionLabel: string;
  priceLabel: string;
};

export type PaidServicesAppliedCalculatorRowVm = {
  label: string;
  variant: { type: 'text'; value: string } | { type: 'check' };
  rowKey: string;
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
  /** Показывается под блоком «Количество дней», только при включённом «Поднятие в топ». */
  topTierHintMessage: string;
  topDaysModalTitle: string;
  topDaysModalCloseLabel: string;
  nextLabel: string;
  canProceed: boolean;
  draft: PromotionDraft;
  serviceRows: PaidServicesPromotionServiceRowVm[];
  appliedCalculatorRows: PaidServicesAppliedCalculatorRowVm[];
  appliedPerDayLabel: string;
  appliedPerDayValue: string;
  appliedTotalLabel: string;
  appliedTotalValue: string;
  /** Карточки выбора: один тап применяет дни и закрывает модалку. */
  topDaysModalOptions: readonly PaidServicesTopDaysModalOptionVm[];
  selectedTopDays?: number;
  isTopDaysModalVisible: boolean;
  onPressBack: () => void;
  onToggleService: (key: PromotionServiceKey, enabled: boolean) => void;
  onOpenTopDaysModal: () => void;
  onPickTopDays: (days: number) => void;
  onCloseTopDaysModal: () => void;
  onPressNext: () => void;
};
