import type {
  PromotionPreviewChannel,
  PromotionServiceFlags,
} from '@/screens/PaidServices/domain/promotionDraft';
import type { PaidServicesPromotionPreviewMockListing } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreviewMock';
import type { ListingPromotionPreviewVm } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreview.types';
import type { TextStyle, ViewStyle } from 'react-native';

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

export type PaidServicesPromotionCopy = {
  title: string;
  /** Подпись под шагом 1 степпера (макет: «Шаг 1: …»). */
  step1Subtitle: string;
  servicesTitle: string;
  appliedServicesTitle: string;
  previewSectionTitle: string;
  previewUrgentBadgeLabel: string;
  previewGrowthFooterMessage: string;
  previewModeDesktopA11y: string;
  previewModeMobileA11y: string;
  previewModeReelsA11y: string;
  topDaysLabel: string;
  /** Показывается под блоком «Количество дней», только при включённом «Поднятие в топ». */
  topTierHintMessage: string;
  topDaysModalTitle: string;
  topDaysModalCloseLabel: string;
  nextLabel: string;
  appliedPerDayLabel: string;
  appliedTotalLabel: string;
};

export type PaidServicesPromotionCustomStyles = {
  screen: ViewStyle;
  previewCard: ViewStyle;
  previewSectionTitle: TextStyle;
  scrollContent: ViewStyle;
  footer: ViewStyle;
};

export type PaidServicesPromotionStateModel = {
  status: 'loading' | 'empty' | 'error' | 'content';
};

export type PaidServicesPromotionViewProps = {
  copy: PaidServicesPromotionCopy;
  customStyles: PaidServicesPromotionCustomStyles;
  stateModel: PaidServicesPromotionStateModel;
  previewMode: PromotionPreviewChannel;
  onChangePreviewMode: (mode: PromotionPreviewChannel) => void;
  previewVm: ListingPromotionPreviewVm;
  previewListing: PaidServicesPromotionPreviewMockListing;
  topDaysValueLabel: string;
  canProceed: boolean;
  serviceRows: PaidServicesPromotionServiceRowVm[];
  appliedCalculatorRows: PaidServicesAppliedCalculatorRowVm[];
  appliedPerDayValue: string;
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
