import type { QueryClient } from '@tanstack/react-query';

import { DETAILS_CHATS_LIST_QUERY_KEY } from './chatsQueryKeys';

export function invalidateChatsListQueries(queryClient: QueryClient): void {
  void queryClient.invalidateQueries({ queryKey: ['chats', 'list'] });
}

export function invalidateChatsMessagesForChat(queryClient: QueryClient, chatId: string): void {
  const id = chatId.trim();
  if (!id) return;
  void queryClient.invalidateQueries({ queryKey: ['chats', 'messages', id] });
}

/** Push / WebSocket: обновить список и сообщения диалога (включая `details-preview` в queryKey). */
export function invalidateChatsOnRemoteUpdate(queryClient: QueryClient, chatId?: string): void {
  invalidateChatsListQueries(queryClient);
  if (chatId != null && chatId.trim()) {
    invalidateChatsMessagesForChat(queryClient, chatId);
  }
}

/** Возврат на карточку объявления: свежий чат по объявлению и превью последних сообщений. */
export function invalidateDetailsAskSellerCaches(queryClient: QueryClient): void {
  void queryClient.invalidateQueries({ queryKey: DETAILS_CHATS_LIST_QUERY_KEY });
  void queryClient.invalidateQueries({
    predicate: (q) =>
      Array.isArray(q.queryKey) &&
      q.queryKey[0] === 'chats' &&
      q.queryKey[1] === 'messages' &&
      q.queryKey[3] === 'details-preview',
  });
}
