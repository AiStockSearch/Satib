import { useMemo } from 'react';
import type { I18n } from '@lingui/core';

import type { PromotionDraft } from '@/screens/PaidServices/domain/promotionDraft';

import type { PaidServicesPromotionServiceRowVm, PaidServicesTopDaysModalOptionVm } from './types';
import {
  createPaidServicesPromotionPresenter,
  type PromotionServiceMetaByKey,
} from './PaidServicesPromotion.config';

type UsePaidServicesPromotionConfigParams = {
  services: PromotionDraft['services'];
  topDays: PromotionDraft['top']['days'];
  i18n: I18n;
  serviceMetaByKey: PromotionServiceMetaByKey;
  dayWordForms: {
    one: string;
    few: string;
    many: string;
    other: string;
  };
  topDaysSelectLabel: string;
  topDayCostCaptionLabel: string;
  formatSomLabel: (value: number) => string;
};

type UsePaidServicesPromotionConfigResult = {
  serviceRows: PaidServicesPromotionServiceRowVm[];
  topDaysValueLabel: string;
  topDaysModalOptions: PaidServicesTopDaysModalOptionVm[];
};

export function usePaidServicesPromotionConfig(
  params: UsePaidServicesPromotionConfigParams,
): UsePaidServicesPromotionConfigResult {
  const {
    services,
    topDays,
    i18n,
    serviceMetaByKey,
    dayWordForms,
    topDaysSelectLabel,
    topDayCostCaptionLabel,
    formatSomLabel,
  } = params;

  const presenter = useMemo(
    () =>
      createPaidServicesPromotionPresenter({
        i18n,
        serviceMetaByKey,
        dayWordForms,
        topDaysSelectLabel,
        topDayCostCaptionLabel,
        formatSomLabel,
      }),
    [dayWordForms, formatSomLabel, i18n, serviceMetaByKey, topDayCostCaptionLabel, topDaysSelectLabel],
  );
  const serviceRows = useMemo(() => presenter.buildServiceRows(services), [presenter, services]);
  const topDaysValueLabel = useMemo(
    () => presenter.buildTopDaysValueLabel(topDays),
    [presenter, topDays],
  );
  const topDaysModalOptions = useMemo(() => presenter.buildTopDaysModalOptions(), [presenter]);

  return { serviceRows, topDaysValueLabel, topDaysModalOptions };
}
