export type PromotionPreviewChannel = 'mobile' | 'desktop' | 'reels';

export type PromotionServiceFlags = {
  top: boolean;
  priceHighlight: boolean;
  colorHighlight: boolean;
  urgent: boolean;
  reels: boolean;
  autoRenew: boolean;
};

export type PromotionDraft = {
  services: PromotionServiceFlags;
  top: { enabled: boolean; days?: number };
  previewChannel: PromotionPreviewChannel;
};

/** Варианты «поднятия в топ»: длительность и цена первого дня (мок под макет). */
export const PAID_SERVICES_TOP_DAY_OPTIONS = [
  { days: 3, firstDayPriceSom: 700 },
  { days: 5, firstDayPriceSom: 600 },
  { days: 7, firstDayPriceSom: 500 },
  { days: 15, firstDayPriceSom: 400 },
  { days: 20, firstDayPriceSom: 300 },
  { days: 30, firstDayPriceSom: 200 },
] as const;

export type PaidServicesTopDayOption = (typeof PAID_SERVICES_TOP_DAY_OPTIONS)[number];

export const PAID_SERVICES_TOP_DAY_CHOICES = PAID_SERVICES_TOP_DAY_OPTIONS.map((o) => o.days) as readonly number[];

export function hasAnyPromotionServiceSelected(draft: PromotionDraft): boolean {
  return Object.values(draft.services).some(Boolean);
}

function isPaidServicesTopDayChoice(days: number): boolean {
  return PAID_SERVICES_TOP_DAY_OPTIONS.some((o) => o.days === days);
}

export function isPromotionStepReadyForNext(draft: PromotionDraft): boolean {
  if (!hasAnyPromotionServiceSelected(draft)) {
    return false;
  }
  if (draft.top.enabled) {
    const { days } = draft.top;
    return typeof days === 'number' && isPaidServicesTopDayChoice(days);
  }
  return true;
}
