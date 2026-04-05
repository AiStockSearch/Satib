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
};
