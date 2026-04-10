import type { QueryClient } from '@tanstack/react-query';

export function chatBlockedByMeQueryKey(chatId: string): readonly ['chats', 'blockedByMe', string] {
  return ['chats', 'blockedByMe', chatId.trim()];
}

export function readChatBlockedByMe(queryClient: QueryClient, chatId: string): boolean | undefined {
  return queryClient.getQueryData<boolean>(chatBlockedByMeQueryKey(chatId));
}

export function writeChatBlockedByMe(queryClient: QueryClient, chatId: string, blockedByMe: boolean): void {
  queryClient.setQueryData(chatBlockedByMeQueryKey(chatId), blockedByMe);
}
