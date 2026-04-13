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

export const PAID_SERVICES_TOP_DAY_CHOICES = [3, 7, 14] as const;

export function hasAnyPromotionServiceSelected(draft: PromotionDraft): boolean {
  return Object.values(draft.services).some(Boolean);
}

function isPaidServicesTopDayChoice(days: number): boolean {
  return (PAID_SERVICES_TOP_DAY_CHOICES as readonly number[]).includes(days);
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
