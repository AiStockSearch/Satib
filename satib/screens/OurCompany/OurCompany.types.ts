import type { MarketingRequisitesRow } from '@/components/Organisms/Marketing/MarketingRequisitesBlock';

export type OurCompanyViewModel = {
  requisitesTitle: string;
  requisitesRows: MarketingRequisitesRow[];
  mapCaption: string;
};

export type OurCompanyHandlers = {
  onPressBack: () => void;
};
