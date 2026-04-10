import { QueryClient } from '@tanstack/react-query';

import {
  chatBlockedByMeQueryKey,
  readChatBlockedByMe,
  writeChatBlockedByMe,
} from './chatsBlockedByMeQuery';

describe('chatsBlockedByMeQuery', () => {
  it('builds stable query key with trimmed chat id', () => {
    expect(chatBlockedByMeQueryKey('  c-1  ')).toEqual(['chats', 'blockedByMe', 'c-1']);
  });

  it('reads and writes blocked state in query client cache', () => {
    const qc = new QueryClient();
    expect(readChatBlockedByMe(qc, 'c-1')).toBeUndefined();

    writeChatBlockedByMe(qc, 'c-1', true);
    expect(readChatBlockedByMe(qc, 'c-1')).toBe(true);

    writeChatBlockedByMe(qc, 'c-1', false);
    expect(readChatBlockedByMe(qc, 'c-1')).toBe(false);
  });
});
