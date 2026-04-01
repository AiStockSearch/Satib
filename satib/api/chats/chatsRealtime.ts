import { io, type Socket } from 'socket.io-client';
import type { QueryClient } from '@tanstack/react-query';

type ChatsRealtimeDeps = {
  enabled: boolean;
  serverUrl: string | null;
  queryClient: QueryClient;
};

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

  const invalidateList = () => void queryClient.invalidateQueries({ queryKey: ['chats', 'list'] });
  const invalidateChatMessages = (chatId?: string) => {
    if (!chatId) return;
    void queryClient.invalidateQueries({ queryKey: ['chats', 'messages', chatId] });
  };

  socket.on('chat.updated', (p: { chatId?: string }) => {
    invalidateList();
    invalidateChatMessages(p?.chatId);
  });
  socket.on('message.created', (p: { chatId?: string }) => {
    invalidateList();
    invalidateChatMessages(p?.chatId);
  });
  socket.on('message.updated', (p: { chatId?: string }) => {
    invalidateList();
    invalidateChatMessages(p?.chatId);
  });
  socket.on('message.deleted', (p: { chatId?: string }) => {
    invalidateList();
    invalidateChatMessages(p?.chatId);
  });

  return () => {
    try {
      socket?.removeAllListeners();
      socket?.disconnect();
    } catch {
      // ignore
    }
  };
}

