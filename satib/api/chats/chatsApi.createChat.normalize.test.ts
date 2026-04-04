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

  it('reads _id (mongo-like root)', () => {
    expect(extractChatIdFromCreateChatPayload({ _id: 'mongo-chat-1', adId: 'ad-1' })).toBe('mongo-chat-1');
  });

  it('reads conversationId', () => {
    expect(extractChatIdFromCreateChatPayload({ conversationId: 'conv-1' })).toBe('conv-1');
  });

  it('reads conversation_id in deep branch', () => {
    expect(
      extractChatIdFromCreateChatPayload({
        meta: { nested: { conversation_id: 'deep-conv' } },
      })
    ).toBe('deep-conv');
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

  it('reads chatId from result / payload envelope', () => {
    expect(extractChatIdFromCreateChatPayload({ result: { chatId: 'env-r' } })).toBe('env-r');
    expect(extractChatIdFromCreateChatPayload({ payload: { id: 'env-p' } })).toBe('env-p');
  });

  it('reads chatId from JSON string in data', () => {
    expect(
      extractChatIdFromCreateChatPayload({
        data: '{"chatId":"from-string-json","adId":"ad-1"}',
      })
    ).toBe('from-string-json');
  });

  it('reads deep chatId without mistaking ad.id', () => {
    expect(
      extractChatIdFromCreateChatPayload({
        data: {
          ad: { id: 'ad-uuid-should-not-be-used' },
          chatId: 'real-chat',
        },
      })
    ).toBe('real-chat');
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
