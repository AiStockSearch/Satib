import type { MarketingRequisitesRow } from '@/components/Organisms/Marketing/MarketingRequisitesBlock';

export type OurCompanyViewModel = {
  requisitesTitle: string;
  requisitesRows: MarketingRequisitesRow[];
  mapCaption: string;
  /** When `useYandexMap` and both coordinates are finite, `MarketingMapBlock` shows native `MapView` (Google on Android). */
  useYandexMap: boolean;
  mapLatitude?: number;
  mapLongitude?: number;
};

export type OurCompanyHandlers = {
  onPressBack: () => void;
};
