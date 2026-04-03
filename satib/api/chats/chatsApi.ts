import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import { redactFields } from '@/core/logger/Logger';
import { generateIdempotencyKey } from '@/utils/idempotencyKey';
import {
  getChatMessageDeletePath,
  getChatMessageEditPath,
  getChatMessageReadPath,
  getChatMessagesPath,
  getCreateChatPath,
  getSendChatMessagePath,
  getChatsPath,
} from './chatsEndpoints';

export type CreateChatDto = { adId: string };
export type CreateChatResponseDto = {
  id?: string;
  chatId: string;
  adId: string;
  buyerId?: string;
  sellerId?: string;
};

export type ChatAdSnapshotDto = {
  id: string;
  title: string | null;
  price: { value: number | null; currency: string | null } | null;
};

export type ChatListItemDto = {
  id: string;
  chatId: string;
  companionId: string;
  isSeller: boolean;
  pinnedAt: string | null;
  isArchived: boolean;
  important: boolean;
  manualUnread: boolean;
  lastReadAt: string | null;
  lastActivityAt: string;
  isUnread: boolean;
  lastMessageAt: string | null;
  lastMessagePreview: string | null;
  lastMessageSenderId: string | null;
  ad: ChatAdSnapshotDto | null;
};

export type MessageDto = {
  id: string;
  chatId: string;
  senderId: string;
  content: string;
  status?: string;
  attachmentUrl?: string | null;
  createdAt: string;
};

export type CreateMessageDto = { content: string };

export type MarkMessageReadResponseDto = { ok: true; messageId: string };

export type GetChatsParams = {
  filter?: 'all' | 'archived' | 'unread' | 'important';
  search?: string;
};

export type GetMessagesParams = {
  cursor?: string;
  limit?: number;
  search?: string;
  order?: 'asc' | 'desc';
};

type ChatsApiDeps = {
  baseUrl?: string | null;
};

export function createChatsApi(deps: ChatsApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[chatsApi]' });
  const shouldLog = process.env.NODE_ENV !== 'test';

  async function getChats(params: GetChatsParams = {}): Promise<ChatListItemDto[]> {
    if (shouldLog) logger.info('chats.list.request', redactFields({ params }));
    const resp = await http.get<ChatListItemDto[]>(getChatsPath(), { params });
    if (shouldLog)
      logger.info(
        'chats.list.response',
        redactFields({ status: resp.status, count: Array.isArray(resp.data) ? resp.data.length : null })
      );
    return resp.data;
  }

  async function createChat(adId: string): Promise<CreateChatResponseDto> {
    const payload: CreateChatDto = { adId };
    if (shouldLog) logger.info('chats.create.request', redactFields({ adId }));
    const resp = await http.post<CreateChatResponseDto>(getCreateChatPath(), payload);
    if (shouldLog) logger.info('chats.create.response', redactFields({ status: resp.status, chatId: resp.data?.chatId, adId }));
    return resp.data;
  }

  async function getMessages(chatId: string, params: GetMessagesParams = {}): Promise<MessageDto[]> {
    if (shouldLog) logger.info('chats.messages.list.request', redactFields({ chatId, params }));
    const resp = await http.get<MessageDto[]>(getChatMessagesPath(chatId), { params });
    if (shouldLog) logger.info('chats.messages.list.response', redactFields({ chatId, status: resp.status, count: Array.isArray(resp.data) ? resp.data.length : null }));
    return resp.data;
  }

  async function sendMessage(chatId: string, content: string): Promise<MessageDto> {
    const payload: CreateMessageDto = { content };
    const idempotencyKey = generateIdempotencyKey();
    if (shouldLog) logger.info('chats.messages.send.request', redactFields({ chatId, contentLength: content.length, idempotencyKey }));
    const resp = await http.post<MessageDto>(getSendChatMessagePath(chatId), payload, {
      headers: { 'Idempotency-Key': idempotencyKey },
    });
    if (shouldLog) logger.info('chats.messages.send.response', redactFields({ chatId, status: resp.status, messageId: resp.data?.id }));
    return resp.data;
  }

  async function markMessageRead(messageId: string): Promise<MarkMessageReadResponseDto> {
    if (shouldLog) logger.info('chats.messages.read.request', redactFields({ messageId }));
    const resp = await http.patch<MarkMessageReadResponseDto>(getChatMessageReadPath(messageId));
    if (shouldLog) logger.info('chats.messages.read.response', redactFields({ messageId, status: resp.status, ok: resp.data?.ok }));
    return resp.data;
  }

  async function deleteMessage(messageId: string): Promise<{ ok: true; messageId: string }> {
    if (shouldLog) logger.info('chats.messages.delete.request', redactFields({ messageId }));
    const resp = await http.delete<{ ok: true; messageId: string }>(getChatMessageDeletePath(messageId));
    if (shouldLog) logger.info('chats.messages.delete.response', redactFields({ messageId, status: resp.status, ok: resp.data?.ok }));
    return resp.data;
  }

  async function editMessage(messageId: string, content: string): Promise<MessageDto> {
    if (shouldLog) logger.info('chats.messages.edit.request', redactFields({ messageId, contentLength: content.length }));
    const resp = await http.patch<MessageDto>(getChatMessageEditPath(messageId), { content });
    if (shouldLog) logger.info('chats.messages.edit.response', redactFields({ messageId, status: resp.status }));
    return resp.data;
  }

  return { getChats, createChat, getMessages, sendMessage, markMessageRead, deleteMessage, editMessage };
}

export const chatsApi = createChatsApi();

