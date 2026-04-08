import type { MessageDto } from '@/api/chats';

import { mapMessageDtoToDialogVm } from '../mapMessageToVm';

const baseDto = (over: Partial<MessageDto>): MessageDto =>
  ({
    id: 'm1',
    chatId: 'c1',
    senderId: 'user-a',
    content: 'hi',
    status: 'sent',
    attachmentUrl: null,
    createdAt: '2026-04-06T12:30:00.000Z',
    deliveries: [],
    ...over,
  }) as MessageDto;

describe('mapMessageDtoToDialogVm', () => {
  it('isMine true when senderId matches myUserId', () => {
    const vm = mapMessageDtoToDialogVm(baseDto({ senderId: 'me-1' }), 'me-1');
    expect(vm.isMine).toBe(true);
    expect(vm.text).toBe('hi');
    expect(vm.timeText).toMatch(/^\d{2}:\d{2}$/);
  });

  it('isMine false when myUserId missing (ADR fallback)', () => {
    const vm = mapMessageDtoToDialogVm(baseDto({ senderId: 'me-1' }), undefined);
    expect(vm.isMine).toBe(false);
  });

  it('isMine false when myUserId empty string', () => {
    const vm = mapMessageDtoToDialogVm(baseDto({ senderId: 'me-1' }), '');
    expect(vm.isMine).toBe(false);
  });

  it('isMine false when sender differs', () => {
    const vm = mapMessageDtoToDialogVm(baseDto({ senderId: 'other' }), 'me-1');
    expect(vm.isMine).toBe(false);
  });

  it('timeText empty for invalid date', () => {
    const vm = mapMessageDtoToDialogVm(baseDto({ createdAt: 'not-a-date' }), 'x');
    expect(vm.timeText).toBe('');
  });
});

