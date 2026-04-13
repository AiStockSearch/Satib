import type { PaidServicesStackParamList } from './PaidServicesFlowParamList';

export const PAID_SERVICES_FLOW_ROUTER = {
  Packages: 'PaidServicesPackages',
  Promotion: 'PaidServicesPromotion',
  PromotionAdSelect: 'PaidServicesPromotionAdSelect',
  Success: 'PaidServicesSuccess',
} as const satisfies Record<string, keyof PaidServicesStackParamList>;
