import { useCallback, useRef } from 'react';
import axios from 'axios';
import { useQueryClient } from '@tanstack/react-query';

import { chatsApi } from '@/api/chats';
import { getHttpErrorDto, joinHttpErrorMessage } from '@/api/http/httpError';

type Params = {
  itemId: string;
  /** Если чат для объявления уже существует — используем его и не вызываем createChat. */
  existingChatId?: string | null;
  sellerName: string;
  /** Заголовок объявления для шапки чата (приоритетнее имени продавца). */
  listingTitle: string;
  copy: {
    errorTitle: string;
    fallbackSendError: string;
    missingChatId: string;
    badRequest400: string;
    forbidden403: string;
  };
  onOpenChat: (chatId: string, title: string) => void;
  onShowError: (title: string, message: string) => void;
  onShowBlockedSendModal?: (payload: { chatId: string | null; message: string }) => void;
};

const MISSING_CHAT_ID = 'missing-chat-id';

function pickAskSellerErrorMessage(err: unknown, copy: Params['copy']): string {
  const fallback = copy.fallbackSendError;
  if (err instanceof Error && err.message === MISSING_CHAT_ID) {
    return copy.missingChatId;
  }
  if (!axios.isAxiosError(err)) return fallback;
  const dto = getHttpErrorDto(err);
  const fromDto = joinHttpErrorMessage(dto?.message);
  if (fromDto) return fromDto;
  const status = err.response?.status;
  if (status === 400) {
    return copy.badRequest400;
  }
  if (status === 403) {
    return copy.forbidden403;
  }
  return fallback;
}

function isBlockedSendError(err: unknown): boolean {
  if (!axios.isAxiosError(err)) return false;
  const status = err.response?.status;
  if (status !== 409) return false;
  const dto = getHttpErrorDto(err);
  const text = [joinHttpErrorMessage(dto?.message), err.message]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return text.includes('block') || text.includes('заблок');
}

export function useDetailsAskSellerFlow({
  itemId,
  existingChatId = null,
  sellerName,
  listingTitle,
  copy,
  onOpenChat,
  onShowError,
  onShowBlockedSendModal,
}: Params) {
  const queryClient = useQueryClient();
  const askSubmitInFlightRef = useRef(false);

  const navigateToChat = useCallback(
    (chatId: string) => {
      const header = listingTitle.trim() || sellerName;
      onOpenChat(chatId, header);
    },
    [listingTitle, onOpenChat, sellerName]
  );

  const onSubmitQuestion = useCallback(
    async (message: string, _options?: unknown) => {
      if (!itemId.trim()) return;
      const trimmed = message.trim();
      if (!trimmed || askSubmitInFlightRef.current) return;
      askSubmitInFlightRef.current = true;
      let resolvedChatId = String(existingChatId ?? '').trim();
      try {
        if (!resolvedChatId) {
          const created = await chatsApi.createChat(itemId);
          resolvedChatId = String(created.chatId ?? created.id ?? '').trim();
        }
        if (!resolvedChatId) {
          throw new Error(MISSING_CHAT_ID);
        }
        await chatsApi.sendMessage(resolvedChatId, trimmed);
        void queryClient.invalidateQueries({ queryKey: ['chats', 'list'] });
        void queryClient.invalidateQueries({ queryKey: ['chats', 'messages', resolvedChatId] });
        navigateToChat(resolvedChatId);
      } catch (err) {
        if (isBlockedSendError(err)) {
          if (onShowBlockedSendModal) {
            onShowBlockedSendModal({ chatId: resolvedChatId || null, message: trimmed });
            return;
          }
        }
        onShowError(copy.errorTitle, pickAskSellerErrorMessage(err, copy));
        return;
      } finally {
        askSubmitInFlightRef.current = false;
      }
    },
    [copy, existingChatId, itemId, navigateToChat, onShowBlockedSendModal, onShowError, queryClient]
  );

  const onRetryAfterUnblock = useCallback(
    async ({ chatId, message }: { chatId: string; message: string }): Promise<boolean> => {
      const id = chatId.trim();
      const trimmed = message.trim();
      if (!id || !trimmed) {
        onShowError(copy.errorTitle, copy.fallbackSendError);
        return false;
      }
      try {
        await chatsApi.unblockUser(id);
        await chatsApi.sendMessage(id, trimmed);
        void queryClient.invalidateQueries({ queryKey: ['chats', 'list'] });
        void queryClient.invalidateQueries({ queryKey: ['chats', 'messages', id] });
        navigateToChat(id);
        return true;
      } catch (err) {
        onShowError(copy.errorTitle, pickAskSellerErrorMessage(err, copy));
        return false;
      }
    },
    [copy, navigateToChat, onShowError, queryClient]
  );

  return {
    onSubmitQuestion,
    onRetryAfterUnblock,
  };
}
