import type { CreateReviewReportBody } from '@/api/reviews/reviews.types';
import type { ReviewReportPayload, ReviewReportReasonItem } from '@/components/Modal';

const MAX_REASON_LEN = 4000;

/**
 * Тело POST /reviews/:reviewId/report по OpenAPI: одно поле `reason` (string, minLength 1).
 * В UI причины — по id; в API уходит человекочитаемая строка: подписи через «; », комментарий с новой строки.
 */
export function buildReviewReportRequestBody(
  payload: ReviewReportPayload,
  catalog: ReviewReportReasonItem[]
): CreateReviewReportBody {
  const idSet = new Set(payload.reasons);
  const labels = catalog.filter((r) => idSet.has(r.id)).map((r) => r.label);
  const header = labels.join('; ');
  const comment = payload.comment.trim();
  const parts = [header, comment].filter((p) => p.length > 0);
  let reason = parts.join('\n\n').trim();
  if (!reason) reason = 'report';
  if (reason.length > MAX_REASON_LEN) {
    reason = reason.slice(0, MAX_REASON_LEN);
  }
  return { reason };
}
