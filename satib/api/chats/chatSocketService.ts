import { io, type Socket } from 'socket.io-client';
import type { QueryClient } from '@tanstack/react-query';

import { getSatibServerBaseUrl } from '@/api/config';
import { tokenManager } from '@/core/auth';
import { ConsoleLogger } from '@/core/logger';

import { attachChatsRealtimeSocketHandlers } from './chatsRealtime';
import { invalidateChatsOnRemoteUpdate } from './chatsQueriesInvalidate';
import { extractChatIdFromSocketPayload } from './chatsRealtimePayload';
import { chatRealtimeBus } from './chatRealtimeBus';

const CHAT_SOCKET_NAMESPACE = '/ws/chat';
const CHAT_SOCKET_IO_PATH = '/ws/chat/socket.io/';

export function isSatibChatRealtimeEnabled(): boolean {
  return String(process.env.EXPO_PUBLIC_SATIB_CHAT_REALTIME ?? '').trim() === '1';
}

/** Исходящее `chat:typing` (сервер ожидает payload с `chatId` / `typing`). */
export function emitChatTypingIfConnected(payload: { chatId: string; typing: boolean }): void {
  const s = socket;
  if (!s?.connected) return;
  const chatId = payload.chatId.trim();
  if (!chatId) return;
  try {
    s.emit('chat:typing', { chatId, typing: payload.typing });
  } catch (e) {
    chatSocketLogger.debug('chat:typing.emit.failed', { message: e instanceof Error ? e.message : String(e) });
  }
}

/** Исходящее `chat:read` (дублирует PATCH read для realtime-контуров). */
export function emitChatReadIfConnected(payload: { chatId: string; messageId: string }): void {
  const s = socket;
  if (!s?.connected) return;
  const chatId = payload.chatId.trim();
  const messageId = payload.messageId.trim();
  if (!chatId || !messageId) return;
  try {
    s.emit('chat:read', { chatId, messageId });
  } catch (e) {
    chatSocketLogger.debug('chat:read.emit.failed', { message: e instanceof Error ? e.message : String(e) });
  }
}

/** Исходящее `chat:sendMessage` — тот же `tempId`, что и у REST, для идемпотентности на сервере. */
export function emitChatSendMessageIfConnected(payload: { chatId: string; content: string; tempId: string }): void {
  const s = socket;
  if (!s?.connected) return;
  const chatId = payload.chatId.trim();
  const tempId = payload.tempId.trim();
  if (!chatId || !tempId) return;
  try {
    s.emit('chat:sendMessage', { chatId, content: payload.content, tempId });
  } catch (e) {
    chatSocketLogger.debug('chat:sendMessage.emit.failed', { message: e instanceof Error ? e.message : String(e) });
  }
}

const chatSocketLogger = new ConsoleLogger({
  debugEnabled: __DEV__,
  prefix: '[chatSocket]',
});

let socket: Socket | null = null;
let detachLegacyHandlers: (() => void) | null = null;
let detachConnectInit: (() => void) | null = null;
let detachDomainHandlers: (() => void) | null = null;
let lastAuthToken: string | null = null;
let latestQueryClient: QueryClient | null = null;

function bump(chatId?: string): void {
  if (!latestQueryClient) return;
  invalidateChatsOnRemoteUpdate(latestQueryClient, chatId);
}

function normalizeSendMessageArgs(args: unknown[]): { message?: Record<string, unknown> } {
  const first = args[0];
  if (Array.isArray(first)) {
    return { message: first[0] as Record<string, unknown> | undefined };
  }
  return { message: first as Record<string, unknown> | undefined };
}

function extractTypingFields(payload: unknown): { chatId?: string; userId?: string | null; typing: boolean } {
  if (payload == null || typeof payload !== 'object') {
    return { typing: false };
  }
  const p = payload as Record<string, unknown>;
  const chatIdRaw = p.chatId ?? p.chat_id;
  const userIdRaw = p.userId ?? p.user_id ?? p.senderId ?? p.sender_id;
  const chatId = typeof chatIdRaw === 'string' ? chatIdRaw.trim() : undefined;
  const userId = typeof userIdRaw === 'string' ? userIdRaw.trim() : userIdRaw == null ? null : String(userIdRaw);
  if (typeof p.typing === 'boolean') {
    return { chatId, userId, typing: p.typing };
  }
  if (typeof p.isTyping === 'boolean') {
    return { chatId, userId, typing: p.isTyping };
  }
  return { chatId, userId, typing: true };
}

function attachDomainSocketHandlers(s: Socket): () => void {
  const onSendMessage = (...args: unknown[]) => {
    const { message } = normalizeSendMessageArgs(args);
    const chatIdRaw = message?.chatId ?? message?.chat_id;
    const chatId = typeof chatIdRaw === 'string' ? chatIdRaw.trim() : '';
    const messageIdRaw = message?.id;
    if (chatId) {
      bump(chatId);
      if (typeof messageIdRaw === 'string' && messageIdRaw.trim()) {
        chatRealtimeBus.emit('chat:message:received', { chatId, messageId: messageIdRaw.trim() });
      }
    } else {
      bump(undefined);
    }
  };

  const onTyping = (payload: unknown) => {
    const { chatId, userId, typing } = extractTypingFields(payload);
    const fallbackChatId = chatId ?? extractChatIdFromSocketPayload(payload);
    if (!fallbackChatId) return;
    chatRealtimeBus.emit('chat:typing', { chatId: fallbackChatId, typing, userId });
  };

  const onReadOrDelivered = (payload: unknown) => {
    const id = extractChatIdFromSocketPayload(payload);
    bump(id);
  };

  s.on('chat:sendMessage', onSendMessage);
  s.on('chat:typing', onTyping);
  s.on('chat:read', onReadOrDelivered);
  s.on('chat:delivered', onReadOrDelivered);

  return () => {
    s.off('chat:sendMessage', onSendMessage);
    s.off('chat:typing', onTyping);
    s.off('chat:read', onReadOrDelivered);
    s.off('chat:delivered', onReadOrDelivered);
  };
}

function wireChatInitOnConnect(s: Socket): () => void {
  const onConnect = () => {
    try {
      s.emit('chat:init', {});
    } catch (e) {
      chatSocketLogger.debug('chat:init.emit.failed', { message: e instanceof Error ? e.message : String(e) });
    }
  };
  s.on('connect', onConnect);
  return () => {
    s.off('connect', onConnect);
  };
}

function teardownSocketInstance(): void {
  detachConnectInit?.();
  detachConnectInit = null;
  detachDomainHandlers?.();
  detachDomainHandlers = null;
  detachLegacyHandlers?.();
  detachLegacyHandlers = null;
  try {
    socket?.removeAllListeners();
    socket?.disconnect();
  } catch {
    // ignore
  }
  socket = null;
  lastAuthToken = null;
}

/** Полностью отключает Socket.IO чата (logout, offline по политике A, выключенный флаг). */
export function stopChatSocket(): void {
  teardownSocketInstance();
}

export type SyncChatSocketFromAppStateParams = {
  queryClient: QueryClient;
  isSignedIn: boolean;
  networkOnline: boolean;
  enabled: boolean;
};

/**
 * Идемпотентная синхронизация: один сокет на сессию, корректный URL/handshake.
 * Вызывать из корневого моста (не из экранов).
 */
export function syncChatSocketFromAppState(params: SyncChatSocketFromAppStateParams): void {
  latestQueryClient = params.queryClient;

  if (!params.enabled || !params.isSignedIn || !params.networkOnline) {
    stopChatSocket();
    return;
  }

  const token = tokenManager.getAccessToken();
  if (!token) {
    stopChatSocket();
    return;
  }

  const baseUrl = getSatibServerBaseUrl();
  if (!baseUrl) {
    stopChatSocket();
    return;
  }

  if (socket && lastAuthToken === token && socket.connected) {
    return;
  }

  if (socket) {
    teardownSocketInstance();
  }

  lastAuthToken = token;

  try {
    const s = io(`${baseUrl}${CHAT_SOCKET_NAMESPACE}`, {
      path: CHAT_SOCKET_IO_PATH,
      transports: ['websocket'],
      reconnection: true,
      auth: { token },
    });
    socket = s;

    detachConnectInit = wireChatInitOnConnect(s);
    detachLegacyHandlers = attachChatsRealtimeSocketHandlers(s, bump);
    detachDomainHandlers = attachDomainSocketHandlers(s);

    s.on('disconnect', (reason) => {
      chatSocketLogger.debug('socket.disconnect', { reason });
    });
    s.on('connect_error', (err) => {
      chatSocketLogger.debug('socket.connect_error', { message: err.message });
    });
    s.on('authError', (e) => {
      chatSocketLogger.debug('socket.authError', { payload: e });
    });
    s.on('exception', (e) => {
      chatSocketLogger.debug('socket.exception', { payload: e });
    });
    s.on('chat:init:success', (payload: unknown) => {
      chatSocketLogger.debug('chat:init:success', { hasPayload: payload != null });
    });
  } catch (e) {
    chatSocketLogger.debug('socket.create.failed', { message: e instanceof Error ? e.message : String(e) });
    teardownSocketInstance();
  }
}
