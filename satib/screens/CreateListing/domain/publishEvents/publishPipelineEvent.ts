/**
 * События пайплайна публикации (домен, без Lingui) — для маппинга в UI-журнал позже.
 */
export type PublishPipelineEvent =
  | { type: 'publish_started'; photosCount: number; videosCount: number }
  | { type: 'publish_full_retry_started' }
  | { type: 'retry_started'; failedCount: number }
  | { type: 'media_prepare'; total: number }
  | {
      type: 'media_item_done';
      itemId: string;
      mediaKind: 'photo' | 'video';
      index: number;
      ok: boolean;
      /** Только при ok === false; безопасный ключ, не сырое сообщение. */
      errorKey?: string;
    }
  | { type: 'media_batch_summary'; uploadedCount: number; failedCount: number; totalCount: number }
  | { type: 'persist_started'; intent: 'create' | 'update' }
  | { type: 'persist_success'; intent: 'create' | 'update'; adId?: string }
  | {
      type: 'persist_failed';
      intent: 'create' | 'update';
      /** Классификация ошибки без текста API. */
      failureKey: string;
      httpStatus?: number | null;
    }
  | { type: 'persist_blocked'; intent: 'create' | 'update'; reason: string }
  | { type: 'upload_skipped_no_uploader'; totalMediaCount: number };
