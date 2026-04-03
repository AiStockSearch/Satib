import type { I18n } from '@lingui/core';
import { t } from '@lingui/macro';

import type { ReviewReportPayload, ReviewReportReasonItem } from '@/components/Modal';

/** Порядок пунктов в модалке жалобы на объявление (id уходят в API в `reason`). */
export const LISTING_REPORT_REASON_IDS = [
  'wrong-category',
  'fraud',
  'false-info',
  'forbidden-content',
  'duplicate',
  'unavailable',
  'other',
] as const;

export type ListingReportReasonId = (typeof LISTING_REPORT_REASON_IDS)[number];

function listingReportReasonLabel(id: ListingReportReasonId, i18n: I18n): string {
  switch (id) {
    case 'wrong-category':
      return i18n._(t`Неверная категория`);
    case 'fraud':
      return i18n._(t`Подозрение на мошенничество`);
    case 'false-info':
      return i18n._(t`Ложная информация`);
    case 'forbidden-content':
      return i18n._(t`Недопустимый контент`);
    case 'duplicate':
      return i18n._(t`Дубликат объявления`);
    case 'unavailable':
      return i18n._(t`Товар недоступен`);
    case 'other':
      return i18n._(t`Другое`);
    default: {
      const _exhaustive: never = id;
      return _exhaustive;
    }
  }
}

export function buildLocalizedListingReportReasonCatalog(i18n: I18n): ReviewReportReasonItem[] {
  return LISTING_REPORT_REASON_IDS.map((id) => ({ id, label: listingReportReasonLabel(id, i18n) }));
}

export function buildListingComplaintBody(
  itemId: string,
  payload: ReviewReportPayload,
  catalog: ReviewReportReasonItem[],
  i18n: I18n
) {
  const idSet = new Set(payload.reasons);
  const labels = catalog.filter((r) => idSet.has(r.id)).map((r) => r.label);
  const header = labels.length > 0 ? `${i18n._(t`Причины:`)} ${labels.join('; ')}` : '';
  const body = payload.comment.trim();
  const text = [header, body].filter(Boolean).join('\n\n').slice(0, 4000);
  const reason = payload.reasons.join(',');
  return { type: 'AD' as const, objectId: itemId, reason, text };
}
