export type PaidServicesStackParamList = {
  PaidServicesPackages:
    | {
        source: 'hub' | 'promotion';
        preselectedPackageId?: string;
      }
    | undefined;
  PaidServicesPromotion:
    | {
        source: 'hub' | 'packages';
        preselectedServiceKey?: string;
      }
    | undefined;
  PaidServicesPromotionAdSelect: undefined;
  PaidServicesSuccess: undefined;
};
