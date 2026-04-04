import { extractChatIdFromCreateChatPayload, mergeCreateChatResponse } from './chatsApi';

describe('extractChatIdFromCreateChatPayload', () => {
  it('reads chatId from root', () => {
    expect(extractChatIdFromCreateChatPayload({ chatId: 'a1' })).toBe('a1');
  });

  it('reads id from root', () => {
    expect(extractChatIdFromCreateChatPayload({ id: 'b2' })).toBe('b2');
  });

  it('reads chat_id (snake_case)', () => {
    expect(extractChatIdFromCreateChatPayload({ chat_id: 'c3' })).toBe('c3');
  });

  it('prefers chatId over id', () => {
    expect(extractChatIdFromCreateChatPayload({ chatId: 'x', id: 'y' })).toBe('x');
  });

  it('reads id from nested data', () => {
    expect(extractChatIdFromCreateChatPayload({ data: { id: 'nested-1' } })).toBe('nested-1');
  });

  it('reads chatId from nested data', () => {
    expect(extractChatIdFromCreateChatPayload({ data: { chatId: 'nested-2' } })).toBe('nested-2');
  });

  it('returns empty for empty object', () => {
    expect(extractChatIdFromCreateChatPayload({})).toBe('');
  });

  it('returns empty for null', () => {
    expect(extractChatIdFromCreateChatPayload(null)).toBe('');
  });
});

describe('mergeCreateChatResponse', () => {
  it('merges nested data id and request adId', () => {
    const m = mergeCreateChatResponse({ data: { id: 'room-9' } }, 'ad-1');
    expect(m.chatId).toBe('room-9');
    expect(m.adId).toBe('ad-1');
  });

  it('uses adId from response when present', () => {
    const m = mergeCreateChatResponse({ chatId: 'r', adId: 'from-api' }, 'req');
    expect(m.chatId).toBe('r');
    expect(m.adId).toBe('from-api');
  });
});
