import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { ConsoleLogger, redactFields } from '@/core/logger';
import { generateIdempotencyKey } from '@/utils/idempotencyKey';
import {
  getChatBlockPath,
  getChatMessageDeletePath,
  getChatMessageEditPath,
  getChatMessageReadPath,
  getChatMessagesPath,
  getChatStatePath,
  getChatsBulkStatePath,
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

function coerceChatIdValue(v: unknown): string {
  if (typeof v === 'string' && v.trim().length > 0) return v.trim();
  if (typeof v === 'number' && Number.isFinite(v)) return String(Math.trunc(v));
  return '';
}

/** Сначала однозначные ключи чата, затем общие `id` / `_id` (как в Mongo-ответах). */
const CHAT_ID_KEYS_FLAT = [
  'chatId',
  'chat_id',
  'conversationId',
  'conversation_id',
  'threadId',
  'thread_id',
  'roomId',
  'room_id',
  'id',
  '_id',
] as const;

/** Глубокий обход без произвольного `id`/`_id`, чтобы не подставить ad.id из вложенных объектов. */
const CHAT_ID_KEYS_DEEP = [
  'chatId',
  'chat_id',
  'conversationId',
  'conversation_id',
  'threadId',
  'thread_id',
  'roomId',
  'room_id',
] as const;

function pickChatIdFromRecord(obj: Record<string, unknown>): string {
  for (const key of CHAT_ID_KEYS_FLAT) {
    const id = coerceChatIdValue(obj[key]);
    if (id) return id;
  }
  return '';
}

const CREATE_CHAT_ENVELOPE_KEYS = ['data', 'result', 'payload', 'response', 'body'] as const;

/** Строка JSON в ответе шлюза / двойная сериализация. */
function tryParseJsonIfString(value: unknown): unknown {
  if (typeof value !== 'string') return value;
  const t = value.trim();
  if (t.length === 0) return value;
  if (!(t.startsWith('{') || t.startsWith('['))) return value;
  try {
    return JSON.parse(t) as unknown;
  } catch {
    return value;
  }
}

function pickCreateChatIdFromFlatObject(o: Record<string, unknown>): string {
  const chat = o.chat;
  if (chat && typeof chat === 'object') {
    const fromChat = pickChatIdFromRecord(chat as Record<string, unknown>);
    if (fromChat) return fromChat;
  }
  return pickChatIdFromRecord(o);
}

function extractChatIdWalkEnvelopes(body: unknown, depth: number): string {
  if (depth > 8) return '';
  const parsed = tryParseJsonIfString(body);
  if (!parsed || typeof parsed !== 'object') return '';
  const o = parsed as Record<string, unknown>;

  const hit = pickCreateChatIdFromFlatObject(o);
  if (hit) return hit;

  for (const key of CREATE_CHAT_ENVELOPE_KEYS) {
    if (!(key in o) || o[key] == null) continue;
    const inner = extractChatIdWalkEnvelopes(o[key], depth + 1);
    if (inner) return inner;
  }
  return '';
}

/** Только chatId / chat_id на любой глубине — не трогаем произвольный `id` (например ad.id). */
function findDeepChatIdKeysOnly(node: unknown, depth: number): string {
  if (depth > 8 || node == null) return '';
  const n = tryParseJsonIfString(node);
  if (typeof n === 'string') return '';
  if (Array.isArray(n)) {
    for (const item of n) {
      const f = findDeepChatIdKeysOnly(item, depth + 1);
      if (f) return f;
    }
    return '';
  }
  if (typeof n !== 'object') return '';
  const o = n as Record<string, unknown>;
  for (const key of CHAT_ID_KEYS_DEEP) {
    const v = coerceChatIdValue(o[key]);
    if (v) return v;
  }
  for (const v of Object.values(o)) {
    const f = findDeepChatIdKeysOnly(v, depth + 1);
    if (f) return f;
  }
  return '';
}

/**
 * Разные бэкенды/шлюзы: корень, `data` / `result` / …, несколько уровней вложенности,
 * или JSON-строка вместо объекта. Без обхода произвольного `id` внутри `ad` и т.п.
 */
export function extractChatIdFromCreateChatPayload(body: unknown): string {
  const walked = extractChatIdWalkEnvelopes(body, 0);
  if (walked) return walked;
  return findDeepChatIdKeysOnly(body, 0);
}

export function mergeCreateChatResponse(body: unknown, requestAdId: string): CreateChatResponseDto {
  const chatId = extractChatIdFromCreateChatPayload(body);
  let adId = requestAdId.trim();
  if (body && typeof body === 'object') {
    const o = body as Record<string, unknown>;
    if (typeof o.adId === 'string' && o.adId.trim()) adId = o.adId.trim();
    const inner = o.data;
    if (inner && typeof inner === 'object') {
      const d = inner as Record<string, unknown>;
      if (typeof d.adId === 'string' && d.adId.trim()) adId = d.adId.trim();
    }
  }
  const rest =
    body && typeof body === 'object' && body !== null ? (body as Partial<CreateChatResponseDto>) : {};
  const fallbackChatId =
    chatId ||
    coerceChatIdValue(rest.chatId) ||
    coerceChatIdValue(rest.id) ||
    '';
  return {
    ...(rest as CreateChatResponseDto),
    chatId: fallbackChatId,
    adId,
  };
}

export type ChatAdSnapshotDto = {
  id: string;
  title: string | null;
  price: { value: number | null; currency: string | null } | null;
  /** Превью объявления в списке чатов (если бэкенд отдаёт). */
  imageUrl?: string | null;
  /** Новый контракт chat-list: картинка объявления в поле `photoUrl`. */
  photoUrl?: string | null;
};

export type ChatPeerSnapshotDto = {
  id: string;
  name?: string | null;
  surname?: string | null;
  avatarUrl?: string | null;
  isBlocked?: boolean;
  isDeleted?: boolean;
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
  /** Optional server flag: current user blocked peer in this chat. */
  blockedByMe?: boolean;
  /** Новый контракт chat-list: current user blocked peer in this chat. */
  isPeerBlockedByMe?: boolean;
  /** Новый контракт chat-list: счётчик непрочитанных сообщений. */
  unreadCount?: number;
  /** Новый контракт chat-list: снапшот собеседника. */
  peer?: ChatPeerSnapshotDto | null;
  ad: ChatAdSnapshotDto | null;
};

export type BlockResponseDto = {
  blocked: boolean;
  peerUserId: string;
};

export type MessageDto = {
  id: string;
  chatId: string;
  senderId: string;
  content: string;
  status?: string;
  /** ISO: собеседник открыл/прочитал (если бэкенд отдаёт). */
  readAt?: string | null;
  deliveredAt?: string | null;
  attachmentUrl?: string | null;
  createdAt: string;
};

/** Сервер (chat-service) валидирует `tempId` как UUID — клиентский id черновика/оптимистичного сообщения. */
export type CreateMessageDto = { content: string; tempId: string };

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

/** PATCH /chats/{id}/state — per-user flags (OpenAPI chat-service). */
export type ChatPerUserStatePatchDto = {
  archive?: boolean;
  pin?: boolean;
  important?: boolean;
  markUnread?: boolean;
};

export type BulkChatStateRequestDto = {
  chatIds: string[];
} & Partial<Pick<ChatPerUserStatePatchDto, 'archive' | 'pin' | 'important' | 'markUnread'>>;

export function isChatActionNotSupportedHttpStatus(error: unknown): boolean {
  const status = (error as { response?: { status?: number } })?.response?.status;
  return status === 404 || status === 501;
}

/** Не кладём пустой `search` в query — часто ломает NestJS-валидацию (`search=` → 400 на GET /chats). */
export function buildChatsListQueryParams(params: GetChatsParams): Record<string, string> | undefined {
  const q: Record<string, string> = {};
  if (params.filter) q.filter = params.filter;
  const search = params.search?.trim();
  if (search) q.search = search;
  return Object.keys(q).length > 0 ? q : undefined;
}

/** Только непустые query-параметры (пустые строки не сериализуем). */
export function buildChatsMessagesQueryParams(params: GetMessagesParams): Record<string, string | number> | undefined {
  const q: Record<string, string | number> = {};
  if (params.limit != null && Number.isFinite(Number(params.limit))) {
    q.limit = Number(params.limit);
  }
  if (params.order) q.order = params.order;
  const cursor = params.cursor?.trim();
  if (cursor) q.cursor = cursor;
  const search = params.search?.trim();
  if (search) q.search = search;
  return Object.keys(q).length > 0 ? q : undefined;
}

type ChatsApiDeps = {
  baseUrl?: string | null;
};

export function createChatsApi(deps: ChatsApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[chatsApi]' });
  const shouldLog = process.env.NODE_ENV !== 'test';

  async function getChats(params: GetChatsParams = {}): Promise<ChatListItemDto[]> {
    const query = buildChatsListQueryParams(params);
    if (shouldLog) logger.info('chats.list.request', redactFields({ params: query ?? {} }));
    const resp = await http.get<ChatListItemDto[]>(getChatsPath(), { params: query });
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
    const resp = await http.post<unknown>(getCreateChatPath(), payload);
    const merged = mergeCreateChatResponse(resp.data, adId);
    if (shouldLog)
      logger.info(
        'chats.create.response',
        redactFields({ status: resp.status, chatId: merged.chatId, adId: merged.adId })
      );
    return merged;
  }

  async function getMessages(chatId: string, params: GetMessagesParams = {}): Promise<MessageDto[]> {
    const query = buildChatsMessagesQueryParams(params);
    if (shouldLog) logger.info('chats.messages.list.request', redactFields({ chatId, params: query ?? {} }));
    const resp = await http.get<MessageDto[]>(getChatMessagesPath(chatId), { params: query });
    if (shouldLog) logger.info('chats.messages.list.response', redactFields({ chatId, status: resp.status, count: Array.isArray(resp.data) ? resp.data.length : null }));
    return resp.data;
  }

  async function sendMessage(
    chatId: string,
    content: string,
    opts?: { tempId?: string },
  ): Promise<MessageDto> {
    const raw = opts?.tempId?.trim();
    const tempId = raw && raw.length > 0 ? raw : generateIdempotencyKey();
    const payload: CreateMessageDto = { content, tempId };
    if (shouldLog)
      logger.info('chats.messages.send.request', redactFields({ chatId, contentLength: content.length, tempId }));
    const resp = await http.post<MessageDto>(getSendChatMessagePath(chatId), payload, {
      headers: { 'Idempotency-Key': tempId },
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

  async function patchChatState(chatId: string, body: ChatPerUserStatePatchDto): Promise<unknown> {
    const id = chatId.trim();
    if (shouldLog) logger.info('chats.state.patch.request', redactFields({ chatId: id, bodyKeys: Object.keys(body) }));
    const resp = await http.patch(getChatStatePath(id), body);
    if (shouldLog) logger.info('chats.state.patch.response', redactFields({ chatId: id, status: resp.status }));
    return resp.data;
  }

  async function bulkChatState(body: BulkChatStateRequestDto): Promise<unknown> {
    if (shouldLog)
      logger.info('chats.state.bulk.request', redactFields({ count: body.chatIds?.length ?? 0, bodyKeys: Object.keys(body) }));
    const resp = await http.post(getChatsBulkStatePath(), body);
    if (shouldLog) logger.info('chats.state.bulk.response', redactFields({ status: resp.status }));
    return resp.data;
  }

  async function blockUser(chatId: string): Promise<BlockResponseDto> {
    const id = chatId.trim();
    if (shouldLog) logger.info('chats.block.post.request', redactFields({ chatId: id }));
    const resp = await http.post<BlockResponseDto>(getChatBlockPath(id), {});
    if (shouldLog) logger.info('chats.block.post.response', redactFields({ chatId: id, status: resp.status }));
    return resp.data;
  }

  async function unblockUser(chatId: string): Promise<BlockResponseDto> {
    const id = chatId.trim();
    if (shouldLog) logger.info('chats.block.delete.request', redactFields({ chatId: id }));
    const resp = await http.delete<BlockResponseDto>(getChatBlockPath(id));
    if (shouldLog) logger.info('chats.block.delete.response', redactFields({ chatId: id, status: resp.status }));
    return resp.data;
  }

  return {
    getChats,
    createChat,
    getMessages,
    sendMessage,
    markMessageRead,
    deleteMessage,
    editMessage,
    patchChatState,
    bulkChatState,
    blockUser,
    unblockUser,
  };
}

export const chatsApi = createChatsApi();

