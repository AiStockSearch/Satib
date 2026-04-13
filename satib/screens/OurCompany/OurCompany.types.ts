import type { MarketingRequisitesRow } from '@/components/Organisms/Marketing/MarketingRequisitesBlock';

export type OurCompanyViewModel = {
  requisitesTitle: string;
  requisitesRows: MarketingRequisitesRow[];
  mapCaption: string;
  mapLatitude?: number;
  mapLongitude?: number;
};

export type OurCompanyHandlers = {
  onPressBack: () => void;
};
