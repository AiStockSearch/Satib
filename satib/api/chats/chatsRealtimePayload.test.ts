import {
  CHAT_REALTIME_INVALIDATE_EVENT_NAMES,
  extractChatIdFromSocketPayload,
} from './chatsRealtimePayload';

describe('chatsRealtimePayload', () => {
  it('extractChatIdFromSocketPayload reads chatId and chat_id', () => {
    expect(extractChatIdFromSocketPayload({ chatId: '  a1  ' })).toBe('a1');
    expect(extractChatIdFromSocketPayload({ chat_id: 'b2' })).toBe('b2');
    expect(extractChatIdFromSocketPayload({})).toBeUndefined();
    expect(extractChatIdFromSocketPayload(null)).toBeUndefined();
  });

  it('extractChatIdFromSocketPayload accepts non-empty string', () => {
    expect(extractChatIdFromSocketPayload('  x  ')).toBe('x');
  });

  it('CHAT_REALTIME_INVALIDATE_EVENT_NAMES includes state and message events', () => {
    expect(CHAT_REALTIME_INVALIDATE_EVENT_NAMES).toContain('chat:stateUpdated');
    expect(CHAT_REALTIME_INVALIDATE_EVENT_NAMES).toContain('message.created');
  });
});
