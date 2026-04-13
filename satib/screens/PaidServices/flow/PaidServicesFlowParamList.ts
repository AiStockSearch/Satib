import type { PromotionDraft } from '../domain/promotionDraft';

export type PaidServicesStackParamList = {
  PaidServicesPackages: undefined;
  PaidServicesPromotion: { packageId: string };
  PaidServicesPromotionAdSelect: { packageId: string; promotionDraft: PromotionDraft };
  PaidServicesSuccess: undefined;
};
