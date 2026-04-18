import type { SelectedTariffDto } from '@/api/ads';

import { PROMOTION_CATALOG } from '@/screens/advertisement-screen/Advertisement.promotions.catalog';

import type { PromotionDraft } from './promotionDraft';

/**
 * Собирает `services` для `POST /ads/{id}/promote` и `POST /ads/promote/group`
 * из черновика мастера платных услуг. Длительности для фиксированных услуг берём из
 * {@link PROMOTION_CATALOG} (как на экране объявления); для TOP — из выбранных дней в черновике.
 */
export function buildPromotionTariffsForApi(draft: PromotionDraft): SelectedTariffDto[] {
  const tariffs: SelectedTariffDto[] = [];

  if (draft.services.top && draft.top.enabled && typeof draft.top.days === 'number' && draft.top.days > 0) {
    tariffs.push({ code: 'TOP', durationDays: draft.top.days });
  }

  if (draft.services.priceHighlight) {
    const d = PROMOTION_CATALOG.price.durationDays;
    if (d) tariffs.push({ code: 'PRICE_HIGHLIGHT', durationDays: d });
  }
  if (draft.services.colorHighlight) {
    const d = PROMOTION_CATALOG.color.durationDays;
    if (d) tariffs.push({ code: 'AD_HIGHLIGHT', durationDays: d });
  }
  if (draft.services.urgent) {
    const d = PROMOTION_CATALOG.urgent.durationDays;
    if (d) tariffs.push({ code: 'URGENT', durationDays: d });
  }
  if (draft.services.autoRenew) {
    const d = PROMOTION_CATALOG.autorenew.durationDays;
    if (d) tariffs.push({ code: 'AUTO_RENEW', durationDays: d });
  }

  return tariffs;
}
