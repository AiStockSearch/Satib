import { io, type Socket } from 'socket.io-client';
import type { QueryClient } from '@tanstack/react-query';

import { invalidateChatsOnRemoteUpdate } from './chatsQueriesInvalidate';
import {
  CHAT_REALTIME_INVALIDATE_EVENT_NAMES,
  extractChatIdFromSocketPayload,
} from './chatsRealtimePayload';

type ChatsRealtimeDeps = {
  enabled: boolean;
  serverUrl: string | null;
  queryClient: QueryClient;
};

/**
 * Подписка на события chat-service через Socket.IO (опционально, флаг окружения).
 * Не дублирует нативный WebSocket (`WebSocketManager`) и FCM — см. handoff «Матрица realtime».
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

export function startChatsRealtime({ enabled, serverUrl, queryClient }: ChatsRealtimeDeps): (() => void) | null {
  if (!enabled) return null;
  if (!serverUrl) return null;

  let socket: Socket | null = null;
  try {
    socket = io(serverUrl, {
      transports: ['websocket'],
      autoConnect: true,
      reconnection: true,
    });
  } catch {
    return null;
  }

  const bump = (chatId?: string) => invalidateChatsOnRemoteUpdate(queryClient, chatId);
  const detachHandlers = attachChatsRealtimeSocketHandlers(socket, bump);

  return () => {
    try {
      detachHandlers();
      socket?.removeAllListeners();
      socket?.disconnect();
    } catch {
      // ignore
    }
  };
}
