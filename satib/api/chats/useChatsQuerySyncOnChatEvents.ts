import { useQueryClient } from '@tanstack/react-query';

import { useEventBusListener } from '@/core/react/AppCoreProvider';

import { invalidateChatsOnRemoteUpdate } from './chatsQueriesInvalidate';

/**
 * Синхронизация React Query с шиной `chat:message_received` (FCM → `PushRouter`, нативный JSON WS → `WebSocketManager`).
 * Используется для push/прочих внешних источников обновления.
 */
export function useChatsQuerySyncOnChatEvents(): void {
  const queryClient = useQueryClient();

  useEventBusListener('chat:message_received', (payload) => {
    invalidateChatsOnRemoteUpdate(queryClient, payload.chatId);
  });
}
