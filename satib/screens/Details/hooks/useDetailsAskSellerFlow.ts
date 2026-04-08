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

export function useDetailsAskSellerFlow({
  itemId,
  existingChatId = null,
  sellerName,
  listingTitle,
  copy,
  onOpenChat,
  onShowError,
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
    async (message: string) => {
      if (!itemId.trim()) return;
      const trimmed = message.trim();
      if (!trimmed || askSubmitInFlightRef.current) return;
      askSubmitInFlightRef.current = true;
      try {
        let chatId = String(existingChatId ?? '').trim();
        if (!chatId) {
          const created = await chatsApi.createChat(itemId);
          chatId = String(created.chatId ?? created.id ?? '').trim();
        }
        if (!chatId) {
          throw new Error(MISSING_CHAT_ID);
        }
        await chatsApi.sendMessage(chatId, trimmed);
        void queryClient.invalidateQueries({ queryKey: ['chats', 'list'] });
        void queryClient.invalidateQueries({ queryKey: ['chats', 'messages', chatId] });
        navigateToChat(chatId);
      } catch (err) {
        onShowError(copy.errorTitle, pickAskSellerErrorMessage(err, copy));
        return;
      } finally {
        askSubmitInFlightRef.current = false;
      }
    },
    [copy, existingChatId, itemId, navigateToChat, onShowError, queryClient]
  );

  return {
    onSubmitQuestion,
  };
}
