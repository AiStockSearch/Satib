import { useQueryClient } from '@tanstack/react-query';

import { useEventBusListener } from '@/core/react/AppCoreProvider';

import { invalidateChatsOnRemoteUpdate } from './chatsQueriesInvalidate';

/**
 * Синхронизация React Query с push (`PushRouter` → `chat:message_received`) и WS (`WebSocketManager`).
 * Redux по-прежнему получает событие в `createAppCoreRuntime`; здесь — догрузка превью/списка чатов.
 */
export function useChatsQuerySyncOnChatEvents(): void {
  const queryClient = useQueryClient();

  useEventBusListener('chat:message_received', (payload) => {
    invalidateChatsOnRemoteUpdate(queryClient, payload.chatId);
  });
}
