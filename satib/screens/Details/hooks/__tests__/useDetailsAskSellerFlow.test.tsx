import React from 'react';
import { renderHook } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { useDetailsAskSellerFlow } from '../useDetailsAskSellerFlow';

const mockCreateChat = jest.fn();
const mockSendMessage = jest.fn();

jest.mock('@/api/chats/chatsApi', () => {
  const actual = jest.requireActual('@/api/chats/chatsApi');
  return {
    ...actual,
    chatsApi: {
      ...actual.chatsApi,
      createChat: (...args: unknown[]) => mockCreateChat(...args),
      sendMessage: (...args: unknown[]) => mockSendMessage(...args),
    },
  };
});

function wrapperForClient(qc: QueryClient) {
  return function W({ children }: { children: React.ReactNode }) {
    return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
  };
}

describe('useDetailsAskSellerFlow', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('uses existingChatId and does not call createChat', async () => {
    mockSendMessage.mockResolvedValueOnce({});
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    const onOpenChat = jest.fn();
    const onShowError = jest.fn();

    const { result } = renderHook(
      () =>
        useDetailsAskSellerFlow({
          itemId: 'ad-1',
          existingChatId: 'chat-123',
          sellerName: 'Seller',
          listingTitle: 'Title',
          copy: {
            errorTitle: 'Ошибка',
            fallbackSendError: 'fallback',
            missingChatId: 'missing-chat-id',
            badRequest400: 'bad-request',
            forbidden403: 'forbidden',
          },
          onOpenChat,
          onShowError,
        }),
      { wrapper: wrapperForClient(qc) }
    );

    await expect(result.current.onSubmitQuestion('hello')).resolves.toBeUndefined();
    expect(mockCreateChat).not.toHaveBeenCalled();
    expect(mockSendMessage).toHaveBeenCalledWith('chat-123', 'hello');
    expect(onOpenChat).toHaveBeenCalledWith('chat-123', 'Title');
    expect(onShowError).not.toHaveBeenCalled();
  });

  it('calls createChat once when existingChatId is missing', async () => {
    mockCreateChat.mockResolvedValueOnce({ chatId: 'chat-456' });
    mockSendMessage.mockResolvedValueOnce({});
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    const onOpenChat = jest.fn();
    const onShowError = jest.fn();

    const { result } = renderHook(
      () =>
        useDetailsAskSellerFlow({
          itemId: 'ad-1',
          existingChatId: null,
          sellerName: 'Seller',
          listingTitle: 'Title',
          copy: {
            errorTitle: 'Ошибка',
            fallbackSendError: 'fallback',
            missingChatId: 'missing-chat-id',
            badRequest400: 'bad-request',
            forbidden403: 'forbidden',
          },
          onOpenChat,
          onShowError,
        }),
      { wrapper: wrapperForClient(qc) }
    );

    await expect(result.current.onSubmitQuestion('hello')).resolves.toBeUndefined();
    expect(mockCreateChat).toHaveBeenCalledTimes(1);
    expect(mockSendMessage).toHaveBeenCalledWith('chat-456', 'hello');
    expect(onOpenChat).toHaveBeenCalledWith('chat-456', 'Title');
    expect(onShowError).not.toHaveBeenCalled();
  });

  it('shows missingChatId error when createChat returns empty id', async () => {
    mockCreateChat.mockResolvedValueOnce({ chatId: '' });
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    const onOpenChat = jest.fn();
    const onShowError = jest.fn();

    const { result } = renderHook(
      () =>
        useDetailsAskSellerFlow({
          itemId: 'ad-1',
          sellerName: 'Seller',
          listingTitle: 'Title',
          copy: {
            errorTitle: 'Ошибка',
            fallbackSendError: 'fallback',
            missingChatId: 'missing-chat-id',
            badRequest400: 'bad-request',
            forbidden403: 'forbidden',
          },
          onOpenChat,
          onShowError,
        }),
      { wrapper: wrapperForClient(qc) }
    );

    await expect(result.current.onSubmitQuestion('hello')).resolves.toBeUndefined();
    expect(onShowError).toHaveBeenCalledWith('Ошибка', 'missing-chat-id');
    expect(mockSendMessage).not.toHaveBeenCalled();
    expect(onOpenChat).not.toHaveBeenCalled();
  });

  it('does not reject outward when createChat fails (calls onShowError and returns)', async () => {
    mockCreateChat.mockRejectedValueOnce(new Error('network'));
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    const onOpenChat = jest.fn();
    const onShowError = jest.fn();

    const { result } = renderHook(
      () =>
        useDetailsAskSellerFlow({
          itemId: 'ad-1',
          sellerName: 'Seller',
          listingTitle: 'Title',
          copy: {
            errorTitle: 'Ошибка',
            fallbackSendError: 'fallback',
            missingChatId: 'missing-chat-id',
            badRequest400: 'bad-request',
            forbidden403: 'forbidden',
          },
          onOpenChat,
          onShowError,
        }),
      { wrapper: wrapperForClient(qc) }
    );

    await expect(result.current.onSubmitQuestion('hello')).resolves.toBeUndefined();
    expect(onShowError).toHaveBeenCalled();
    expect(mockSendMessage).not.toHaveBeenCalled();
    expect(onOpenChat).not.toHaveBeenCalled();
  });
});

