export type AppEventMap = {
  'auth:unauthorized': { reason: string };
  'push:received': {
    type: 'chat_message' | 'notification' | 'search_update' | string;
    chatId: string;
    eventId?: string;
    createdAt?: string;
    payload?: Record<string, unknown>;
  };
  'chat:message_received': {
    chatId: string;
    messageId: string;
    createdAt?: string;
  };
  'settings:invalidate': { keys?: string[] } | undefined;
  'notifications:invalidate': undefined;
  'search:invalidate': undefined;
  /** Инвалидация списка «Мои объявления» (push / WS / ручной emit). */
  'my-ads:invalidate': undefined;
  'ws:channel_switch': { slot: number; url: string } | undefined;
  'ui:bottom-tabs:hide': undefined;
  'ui:bottom-tabs:show': undefined;
  'notifications:settings:category_toggles_changed': { source: 'storage' | 'ui' } | undefined;
  /** Завершён debounced flush синка избранного (успех, цепочка tail или ошибка+reconcile). */
  'favorites:remote_sync_settled': { adId: string };
  /** Локальное/MMKV и RQ выровнены под сервер для объявления. */
  'favorites:server_reconciled': { adId: string; isPinned: boolean };
  /** Не удалось add/remove и не удалось восстановить состояние через check. */
  'favorites:remote_sync_failed': { adId: string };
  /** Сверка избранного с сервером (пуш, ручной emit). Без adIds — все закреплённые в DataStore. */
  'favorites:reconcile_request': { adIds?: string[] } | undefined;
};
