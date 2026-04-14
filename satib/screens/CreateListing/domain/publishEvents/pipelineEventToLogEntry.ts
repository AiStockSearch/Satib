import { generateIdempotencyKey } from '@/utils/idempotencyKey';

import type { PublishPipelineEvent } from './publishPipelineEvent';
import type { PublishLogEntry } from './types';
import { persistBlockedReasonLogKey } from './publishLogSanitize';

/**
 * Маппинг события пайплайна в запись журнала (без `ts` — добавляет `appendPublishLogEntry`).
 */
export function pipelineEventToLogEntry(e: PublishPipelineEvent): Omit<PublishLogEntry, 'ts'> {
  const id = generateIdempotencyKey();

  switch (e.type) {
    case 'publish_started':
      return {
        id,
        kind: 'info',
        messageKey: 'listing.publishLog.publish_started',
        messageParams: { photosCount: e.photosCount, videosCount: e.videosCount },
      };
    case 'publish_full_retry_started':
      return {
        id,
        kind: 'info',
        messageKey: 'listing.publishLog.publish_full_retry_started',
        messageParams: {},
      };
    case 'retry_started':
      return {
        id,
        kind: 'info',
        messageKey: 'listing.publishLog.retry_started',
        messageParams: { failedCount: e.failedCount },
      };
    case 'media_prepare':
      return {
        id,
        kind: 'info',
        messageKey: 'listing.publishLog.media_prepare',
        messageParams: { total: e.total },
      };
    case 'media_item_done':
      return {
        id,
        kind: e.ok ? 'success' : 'error',
        messageKey: e.ok ? 'listing.publishLog.media_item_ok' : 'listing.publishLog.media_item_fail',
        messageParams: {
          index: e.index + 1,
          mediaKind: e.mediaKind,
          ...(!e.ok && e.errorKey ? { errorKey: e.errorKey } : {}),
        },
      };
    case 'media_batch_summary':
      return {
        id,
        kind: e.failedCount > 0 ? 'error' : 'info',
        messageKey: 'listing.publishLog.media_batch_summary',
        messageParams: {
          uploaded: e.uploadedCount,
          failed: e.failedCount,
          total: e.totalCount,
        },
      };
    case 'persist_started':
      return {
        id,
        kind: 'info',
        messageKey: 'listing.publishLog.persist_started',
        messageParams: { intent: e.intent },
      };
    case 'persist_success':
      return {
        id,
        kind: 'success',
        messageKey: 'listing.publishLog.persist_success',
        messageParams: { intent: e.intent },
      };
    case 'persist_failed':
      return {
        id,
        kind: 'error',
        messageKey: 'listing.publishLog.persist_failed',
        messageParams: {
          intent: e.intent,
          failureKey: e.failureKey,
          httpStatus: e.httpStatus ?? '',
        },
      };
    case 'persist_blocked':
      return {
        id,
        kind: 'error',
        messageKey: 'listing.publishLog.persist_blocked',
        messageParams: { intent: e.intent, reasonKey: persistBlockedReasonLogKey(e.reason) },
      };
    case 'upload_skipped_no_uploader':
      return {
        id,
        kind: 'info',
        messageKey: 'listing.publishLog.upload_skipped_no_uploader',
        messageParams: { total: e.totalMediaCount },
      };
    default: {
      const _x: never = e;
      return _x;
    }
  }
}
