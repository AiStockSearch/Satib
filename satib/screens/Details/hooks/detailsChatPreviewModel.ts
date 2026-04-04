import type { ChatListItemDto, MessageDto } from '@/api/chats';

/** Сколько строк показываем в блоке «Переписка с продавцом». */
export const DETAILS_CHAT_PREVIEW_DISPLAY_LIMIT = 4;

export type DetailsChatPreviewLine = {
  id: string;
  text: string;
  timeText: string;
  isMine: boolean;
  outgoingReadByPeer: boolean;
  incomingUnreadForMe: boolean;
};

function formatTimeHHmm(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function isOutgoingReadByPeer(m: MessageDto): boolean {
  const s = (m.status ?? '').toLowerCase();
  if (s === 'read' || s === 'seen') return true;
  const ra = m.readAt;
  if (ra != null && String(ra).trim() !== '') return true;
  return false;
}

function isIncomingUnreadForMe(createdAt: string, lastReadAt: string | null): boolean {
  const msgT = new Date(createdAt).getTime();
  if (Number.isNaN(msgT)) return false;
  if (lastReadAt == null || !String(lastReadAt).trim()) return true;
  const readT = new Date(lastReadAt).getTime();
  if (Number.isNaN(readT)) return true;
  return msgT > readT;
}

function isMineSender(senderId: string, companionId: string): boolean {
  const c = companionId.trim();
  if (!c) return false;
  return senderId.trim() !== c;
}

export function sortMessagesChronological(msgs: MessageDto[]): MessageDto[] {
  return [...msgs].sort((a, b) => {
    const ta = new Date(a.createdAt ?? 0).getTime();
    const tb = new Date(b.createdAt ?? 0).getTime();
    if (Number.isNaN(ta) && Number.isNaN(tb)) return 0;
    if (Number.isNaN(ta)) return -1;
    if (Number.isNaN(tb)) return 1;
    return ta - tb;
  });
}

/**
 * Чистая сборка линий превью: сообщения с API и fallback из строки списка чатов.
 */
export function buildDetailsChatPreviewLines(
  messages: MessageDto[] | undefined,
  listRow: ChatListItemDto | null
): DetailsChatPreviewLine[] {
  const companionId = (listRow?.companionId ?? '').trim();
  const lastReadAt = listRow?.lastReadAt ?? null;

  if (messages && messages.length > 0) {
    const asc = sortMessagesChronological(messages);
    const lastChunk = asc.slice(-DETAILS_CHAT_PREVIEW_DISPLAY_LIMIT);
    return lastChunk.map((m) => {
      const text = (m.content ?? '').trim();
      const mine = isMineSender(m.senderId, companionId);
      return {
        id: m.id,
        text: text.length > 0 ? text : '…',
        timeText: formatTimeHHmm(m.createdAt),
        isMine: mine,
        outgoingReadByPeer: mine ? isOutgoingReadByPeer(m) : false,
        incomingUnreadForMe: !mine ? isIncomingUnreadForMe(m.createdAt, lastReadAt) : false,
      };
    });
  }

  const fallback = (listRow?.lastMessagePreview ?? '').trim();
  if (fallback) {
    const lastSid = (listRow?.lastMessageSenderId ?? '').trim();
    const mine = companionId && lastSid ? lastSid !== companionId : false;
    return [
      {
        id: 'last-preview',
        text: fallback,
        timeText: formatTimeHHmm(listRow?.lastMessageAt ?? listRow?.lastActivityAt),
        isMine: mine,
        outgoingReadByPeer: false,
        incomingUnreadForMe: !mine && Boolean(listRow?.isUnread),
      },
    ];
  }
  return [];
}
