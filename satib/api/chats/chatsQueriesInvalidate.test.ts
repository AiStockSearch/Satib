/// <reference types="jest" />

import { QueryClient } from '@tanstack/react-query';

import { DETAILS_CHATS_LIST_QUERY_KEY } from './chatsQueryKeys';
import {
  invalidateChatsListQueries,
  invalidateChatsMessagesForChat,
  invalidateChatsOnRemoteUpdate,
  invalidateDetailsAskSellerCaches,
} from './chatsQueriesInvalidate';

describe('chatsQueriesInvalidate', () => {
  it('invalidateChatsOnRemoteUpdate invalidates list and messages when chatId set', () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const spy = jest.spyOn(qc, 'invalidateQueries');

    invalidateChatsOnRemoteUpdate(qc, 'chat-1');

    expect(spy).toHaveBeenCalledWith({ queryKey: ['chats', 'list'] });
    expect(spy).toHaveBeenCalledWith({ queryKey: ['chats', 'messages', 'chat-1'] });
  });

  it('invalidateChatsOnRemoteUpdate skips messages when chatId empty', () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const spy = jest.spyOn(qc, 'invalidateQueries');

    invalidateChatsOnRemoteUpdate(qc, '   ');

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith({ queryKey: ['chats', 'list'] });
  });

  it('invalidateDetailsAskSellerCaches targets list key and details-preview predicate', () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const spy = jest.spyOn(qc, 'invalidateQueries');

    invalidateDetailsAskSellerCaches(qc);

    expect(spy).toHaveBeenCalledTimes(2);
    expect(spy).toHaveBeenNthCalledWith(1, { queryKey: DETAILS_CHATS_LIST_QUERY_KEY });
    expect(spy).toHaveBeenNthCalledWith(2, { predicate: expect.any(Function) });
  });

  it('invalidateChatsMessagesForChat trims id', () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const spy = jest.spyOn(qc, 'invalidateQueries');

    invalidateChatsMessagesForChat(qc, '  x  ');
    expect(spy).toHaveBeenCalledWith({ queryKey: ['chats', 'messages', 'x'] });
  });

  it('invalidateChatsListQueries matches prefix', () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const spy = jest.spyOn(qc, 'invalidateQueries');
    invalidateChatsListQueries(qc);
    expect(spy).toHaveBeenCalledWith({ queryKey: ['chats', 'list'] });
  });
});
