import type { ReviewReportPayload } from '@/components/Modal';

export function buildReviewReportReason(payload: ReviewReportPayload): string {
  const parts = [...payload.reasons];
  const c = payload.comment.trim();
  if (c.length > 0) parts.push(c);
  return parts.join('; ') || 'report';
}
