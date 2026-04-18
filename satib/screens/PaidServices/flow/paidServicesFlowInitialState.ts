import { PAID_SERVICES_DEFAULT_PACKAGE_ID } from '../domain/paidServicesMockPackages';
import type { PromotionDraft } from '../domain/promotionDraft';
import type { PaidServicesFlowState } from './paidServicesFlowTypes';

function createInitialPromotion(): PromotionDraft {
  return {
    services: {
      top: false,
      priceHighlight: false,
      colorHighlight: false,
      urgent: false,
      reels: false,
      autoRenew: false,
    },
    top: { enabled: false },
    previewChannel: 'mobile',
  };
}

export function createInitialPaidServicesFlowState(): PaidServicesFlowState {
  return {
    packages: {
      selectedPackageId: PAID_SERVICES_DEFAULT_PACKAGE_ID,
      termsAccepted: false,
      optionB: false,
      boostsCount: null,
    },
    placement: {},
    promotion: createInitialPromotion(),
    promotionAdSelection: {
      selectedAdIds: [],
      selectedMode: 'group',
      singleSelectedAdId: null,
      pricingPerAd: 0,
      checkoutTermsAccepted: false,
      pageState: {
        page: 1,
        pageSize: 10,
        hasNext: false,
        loading: false,
      },
    },
    flowFlags: {
      enteredPromotion: false,
      lastPromotedAdId: null,
      lastPaidServicesSuccessVariant: null,
    },
  };
}
