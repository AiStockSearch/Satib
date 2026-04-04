import { useQueryClient } from '@tanstack/react-query';

import { useEventBusListener } from '@/core/react/AppCoreProvider';

import { invalidateChatsOnRemoteUpdate } from './chatsQueriesInvalidate';

/**
 * Синхронизация React Query с шиной `chat:message_received` (FCM → `PushRouter`, нативный JSON WS → `WebSocketManager`).
 * Опциональный Socket.IO (`startChatsRealtime`) инвалидирует кэш напрямую, минуя шину — см. handoff «Матрица realtime».
 */
export function useChatsQuerySyncOnChatEvents(): void {
  const queryClient = useQueryClient();

  useEventBusListener('chat:message_received', (payload) => {
    invalidateChatsOnRemoteUpdate(queryClient, payload.chatId);
  });
}
