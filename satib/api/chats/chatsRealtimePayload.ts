/**
 * Нормализация payload Socket.IO от chat-service (имена полей могут отличаться).
 * Логируем только факт наличия id, не содержимое сообщений.
 */
export function extractChatIdFromSocketPayload(payload: unknown): string | undefined {
  if (payload == null) return undefined;
  if (typeof payload === 'string') {
    const t = payload.trim();
    return t.length > 0 ? t : undefined;
  }
  if (typeof payload !== 'object') return undefined;
  const p = payload as Record<string, unknown>;
  const raw = p.chatId ?? p.chat_id;
  if (typeof raw === 'string') {
    const id = raw.trim();
    return id.length > 0 ? id : undefined;
  }
  return undefined;
}

/**
 * События, после которых клиент инвалидирует список чатов и (если есть chatId) сообщения.
 * Имена — ориентир; бэкенд может слать подмножество или алиасы — расширять по handoff.
 */
export const CHAT_REALTIME_INVALIDATE_EVENT_NAMES = [
  'chat.updated',
  /** Из описаний OpenAPI / WS рядом с PATCH state */
  'chat:stateUpdated',
  'chat.stateUpdated',
  'message.created',
  'message.updated',
  'message.deleted',
] as const;

export type ChatRealtimeInvalidateEventName = (typeof CHAT_REALTIME_INVALIDATE_EVENT_NAMES)[number];
