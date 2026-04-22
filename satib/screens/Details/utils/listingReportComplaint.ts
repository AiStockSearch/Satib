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

export type ListingComplaintCopy = {
  reasonsHeaderPrefix: string;
};

export function buildListingComplaintBody(
  itemId: string,
  payload: ReviewReportPayload,
  catalog: ReviewReportReasonItem[],
  copy: ListingComplaintCopy
) {
  const idSet = new Set(payload.reasons);
  const labels = catalog.filter((r) => idSet.has(r.id)).map((r) => r.label);
  const header = labels.length > 0 ? `${copy.reasonsHeaderPrefix} ${labels.join('; ')}` : '';
  const body = payload.comment.trim();
  const reason = [payload.reasons.join(','), header, body]
    .filter((part) => part.trim().length > 0)
    .join(' | ')
    .slice(0, 1000);
  return { objectType: 'AD' as const, objectId: itemId, reason };
}
