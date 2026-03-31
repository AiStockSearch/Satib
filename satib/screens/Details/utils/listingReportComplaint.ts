import type { ReviewReportPayload, ReviewReportReasonItem } from '@/components/Modal';

export const LISTING_REPORT_REASONS: ReviewReportReasonItem[] = [
  { id: 'wrong-category', label: 'Неверная категория' },
  { id: 'fraud', label: 'Подозрение на мошенничество' },
  { id: 'false-info', label: 'Ложная информация' },
  { id: 'forbidden-content', label: 'Недопустимый контент' },
  { id: 'duplicate', label: 'Дубликат объявления' },
  { id: 'unavailable', label: 'Товар недоступен' },
  { id: 'other', label: 'Другое' },
];

export function buildListingComplaintBody(itemId: string, payload: ReviewReportPayload, catalog: ReviewReportReasonItem[]) {
  const idSet = new Set(payload.reasons);
  const labels = catalog.filter((r) => idSet.has(r.id)).map((r) => r.label);
  const header = labels.length > 0 ? `Причины: ${labels.join('; ')}` : '';
  const body = payload.comment.trim();
  const text = [header, body].filter(Boolean).join('\n\n').slice(0, 4000);
  const reason = payload.reasons.join(',');
  return { type: 'AD' as const, objectId: itemId, reason, text };
}
