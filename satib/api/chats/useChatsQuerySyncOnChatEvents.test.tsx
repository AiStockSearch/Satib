/// <reference types="jest" />

import React from 'react';
import { render } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { useChatsQuerySyncOnChatEvents } from './useChatsQuerySyncOnChatEvents';

let lastChatMessageHandler: ((p: { chatId: string; messageId: string }) => void) | null = null;

jest.mock('@/core/react/AppCoreProvider', () => ({
  useEventBusListener: (event: string, handler: (p: { chatId: string; messageId: string }) => void) => {
    if (event === 'chat:message_received') {
      lastChatMessageHandler = handler;
    }
  },
}));

function Host() {
  useChatsQuerySyncOnChatEvents();
  return null;
}

describe('useChatsQuerySyncOnChatEvents', () => {
  beforeEach(() => {
    lastChatMessageHandler = null;
  });

  it('invalidates chats list and messages for payload.chatId', () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const spy = jest.spyOn(qc, 'invalidateQueries');

    render(
      <QueryClientProvider client={qc}>
        <Host />
      </QueryClientProvider>
    );

    expect(lastChatMessageHandler).toBeTruthy();
    lastChatMessageHandler?.({ chatId: 'c99', messageId: 'm1' });

    expect(spy).toHaveBeenCalledWith({ queryKey: ['chats', 'list'] });
    expect(spy).toHaveBeenCalledWith({ queryKey: ['chats', 'messages', 'c99'] });
  });
});
