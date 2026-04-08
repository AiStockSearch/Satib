/// <reference types="jest" />

import type { ChatListItemDto, MessageDto } from '@/api/chats';

import {
  buildDetailsChatPreviewLines,
  DETAILS_CHAT_PREVIEW_DISPLAY_LIMIT,
  sortMessagesChronological,
} from '../detailsChatPreviewModel';

function msg(p: Partial<MessageDto> & Pick<MessageDto, 'id' | 'senderId' | 'content'>): MessageDto {
  return {
    chatId: p.chatId ?? 'chat-1',
    createdAt: p.createdAt ?? '2026-01-01T12:00:00.000Z',
    status: p.status,
    readAt: p.readAt,
    ...p,
  } as MessageDto;
}

function listRow(over: Partial<ChatListItemDto> = {}): ChatListItemDto {
  return {
    id: 'chat-1',
    chatId: 'chat-1',
    companionId: 'seller-1',
    isSeller: false,
    pinnedAt: null,
    isArchived: false,
    important: false,
    manualUnread: false,
    lastReadAt: '2026-01-01T11:30:00.000Z',
    lastActivityAt: '2026-01-01T12:00:00.000Z',
    isUnread: false,
    lastMessageAt: null,
    lastMessagePreview: null,
    lastMessageSenderId: null,
    ad: null,
    ...over,
  };
}

describe('sortMessagesChronological', () => {
  it('orders by createdAt ascending', () => {
    const a = msg({ id: '1', senderId: 'u1', content: 'a', createdAt: '2026-01-01T10:00:00.000Z' });
    const b = msg({ id: '2', senderId: 'u1', content: 'b', createdAt: '2026-01-01T12:00:00.000Z' });
    const c = msg({ id: '3', senderId: 'u1', content: 'c', createdAt: '2026-01-01T11:00:00.000Z' });
    expect(sortMessagesChronological([b, c, a]).map((m) => m.id)).toEqual(['1', '3', '2']);
  });
});

describe('buildDetailsChatPreviewLines', () => {
  const baseRow = listRow({ lastMessagePreview: null });

  it('returns empty when no messages and no fallback', () => {
    expect(buildDetailsChatPreviewLines(undefined, baseRow)).toEqual([]);
    expect(buildDetailsChatPreviewLines([], baseRow)).toEqual([]);
  });

  it('keeps last N messages by time after sorting', () => {
    const rows: MessageDto[] = [];
    for (let i = 0; i < DETAILS_CHAT_PREVIEW_DISPLAY_LIMIT + 3; i += 1) {
      rows.push(
        msg({
          id: `m${i}`,
          senderId: i % 2 === 0 ? 'buyer' : 'seller-1',
          content: String(i),
          createdAt: `2026-01-01T${String(10 + i).padStart(2, '0')}:00:00.000Z`,
        })
      );
    }
    const out = buildDetailsChatPreviewLines(rows, listRow());
    expect(out).toHaveLength(DETAILS_CHAT_PREVIEW_DISPLAY_LIMIT);
    expect(out[0]?.text).toBe(String(3));
    expect(out[out.length - 1]?.text).toBe(String(6));
  });

  it('uses list preview fallback when messages missing', () => {
    const row = listRow({
      lastMessagePreview: 'Последнее из списка',
      lastMessageSenderId: 'seller-1',
      lastMessageAt: '2026-01-01T15:00:00.000Z',
    });
    const out = buildDetailsChatPreviewLines(undefined, row);
    expect(out).toEqual([
      expect.objectContaining({
        id: 'last-preview',
        text: 'Последнее из списка',
        isMine: false,
        timeText: expect.stringMatching(/^\d{2}:\d{2}$/),
      }),
    ]);
  });

  it('marks mine outgoing read from status', () => {
    const messages = [
      msg({
        id: 'x',
        senderId: 'me',
        content: 'hi',
        createdAt: '2026-01-01T12:00:00.000Z',
        status: 'read',
      }),
    ];
    const out = buildDetailsChatPreviewLines(messages, listRow());
    expect(out[0]?.isMine).toBe(true);
    expect(out[0]?.outgoingReadByPeer).toBe(true);
  });
});

