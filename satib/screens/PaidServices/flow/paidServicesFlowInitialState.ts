import { PAID_SERVICES_DEFAULT_PACKAGE_ID } from '../domain/paidServicesMockPackages';
import type { PromotionDraft } from '../domain/promotionDraft';
import type { PaidServicesFlowState } from './paidServicesFlowTypes';

const INITIAL_PROMOTION = {
  services: {
    top: false,
    priceHighlight: false,
    colorHighlight: false,
    urgent: false,
    reels: false,
    autoRenew: false,
  },
  top: { enabled: false },
  previewChannel: 'mobile' as const,
} satisfies PromotionDraft;

export function createInitialPaidServicesFlowState(): PaidServicesFlowState {
  return {
    packages: {
      selectedPackageId: PAID_SERVICES_DEFAULT_PACKAGE_ID,
      termsAccepted: false,
      optionB: false,
      boostsCount: null,
    },
    placement: {},
    promotion: INITIAL_PROMOTION,
    flowFlags: { enteredPromotion: false },
  };
}
