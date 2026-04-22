import type { Socket } from 'socket.io-client';

import {
  CHAT_REALTIME_INVALIDATE_EVENT_NAMES,
  extractChatIdFromSocketPayload,
} from './chatsRealtimePayload';

/**
 * Подписка на «наследуемые» имена событий chat-service (инвалидация RQ).
 * Живой клиент Socket.IO поднимает `chatSocketService` — один инстанс на сессию.
 */
export function attachChatsRealtimeSocketHandlers(
  socket: Pick<Socket, 'on' | 'off'>,
  bump: (chatId?: string) => void
): () => void {
  const onRemoteChange = (payload: unknown) => {
    bump(extractChatIdFromSocketPayload(payload));
  };

  for (const eventName of CHAT_REALTIME_INVALIDATE_EVENT_NAMES) {
    socket.on(eventName, onRemoteChange);
  }

  return () => {
    for (const eventName of CHAT_REALTIME_INVALIDATE_EVENT_NAMES) {
      socket.off(eventName, onRemoteChange);
    }
  };
}
