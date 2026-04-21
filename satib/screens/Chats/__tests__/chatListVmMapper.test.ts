import type { ChatListItemDto } from '@/api/chats';

import { formatTimeHHmm, mapChatToVm } from '../domain/chatListVmMapper';

const labels = { fallbackChat: 'Чат', fallbackAdTitle: 'Объявление недоступно' };

describe('chatListVmMapper', () => {
  it('formatTimeHHmm returns empty for null/invalid', () => {
    expect(formatTimeHHmm(null)).toBe('');
    expect(formatTimeHHmm('not-a-date')).toBe('');
  });

  it('mapChatToVm builds dialogHeaderTitle from ad title when present', () => {
    const dto: ChatListItemDto = {
      id: '1',
      chatId: 'c1',
      companionId: 'u1',
      isSeller: false,
      pinnedAt: null,
      isArchived: false,
      important: false,
      manualUnread: false,
      lastReadAt: null,
      lastActivityAt: '2026-03-31T00:00:00.000Z',
      isUnread: true,
      lastMessageAt: null,
      lastMessagePreview: 'hi',
      lastMessageSenderId: null,
      peer: { id: 'u1', name: 'Фирдавс', surname: null, avatarUrl: null },
      blockedByMe: true,
      ad: {
        id: 'listing-1',
        title: 'Квартира в центре',
        price: { value: 10, currency: 'USD' },
        photoUrl: 'https://example.com/ad.webp',
      },
    };

    const vm = mapChatToVm(dto, 'Алиса', labels);
    expect(vm.id).toBe('c1');
    expect(vm.title).toBe('Фирдавс');
    expect(vm.dialogHeaderTitle).toBe('Квартира в центре');
    expect(vm.listingId).toBe('listing-1');
    expect(vm.productThumbUri).toBe('https://example.com/ad.webp');
    expect(vm.productText).toContain('Квартира в центре');
    expect(vm.productText).toContain('10 USD');
    expect(vm.unreadCount).toBe(1);
    expect(vm.blockedByMe).toBe(true);
  });

  it('mapChatToVm falls back to row title when ad title empty', () => {
    const dto: ChatListItemDto = {
      id: '2',
      chatId: 'c2',
      companionId: 'u2',
      isSeller: false,
      pinnedAt: null,
      isArchived: false,
      important: false,
      manualUnread: false,
      lastReadAt: null,
      lastActivityAt: '2026-03-31T10:00:00.000Z',
      isUnread: false,
      lastMessageAt: null,
      lastMessagePreview: null,
      lastMessageSenderId: null,
      ad: { id: 'x', title: '   ', price: null, photoUrl: '   ' },
    };

    const vm = mapChatToVm(dto, 'Боб', labels);
    expect(vm.dialogHeaderTitle).toBe('Боб');
    expect(vm.productThumbUri).toBeUndefined();
  });
});

