import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { I18n } from '@lingui/core';
import { useCallback, useRef } from 'react';
import axios from 'axios';
import { useQueryClient } from '@tanstack/react-query';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { Alert } from 'react-native';

import type { AppStackParamList } from '@/navigation/types';
import { navigateToNestedChatDialog } from '@/navigation/navigateToNestedChatDialog';
import { chatsApi } from '@/api/chats';
import { getHttpErrorDto, joinHttpErrorMessage } from '@/api/http/httpError';

import type { AskSellerSubmitOptions } from '../Details.types';

type Params = {
  itemId: string;
  sellerName: string;
  /** Заголовок объявления для шапки чата (приоритетнее имени продавца). */
  listingTitle: string;
  navigation: NativeStackNavigationProp<AppStackParamList, 'Details'>;
};

const MISSING_CHAT_ID = 'missing-chat-id';

function pickAskSellerErrorMessage(err: unknown, i18n: I18n): string {
  const fallback = i18n._(t`Не удалось отправить сообщение. Попробуйте ещё раз.`);
  if (err instanceof Error && err.message === MISSING_CHAT_ID) {
    return i18n._(
      t`Сервер не вернул идентификатор чата. Обновите приложение или повторите попытку позже.`
    );
  }
  if (!axios.isAxiosError(err)) return fallback;
  const dto = getHttpErrorDto(err);
  const fromDto = joinHttpErrorMessage(dto?.message);
  if (fromDto) return fromDto;
  const status = err.response?.status;
  if (status === 400) {
    return i18n._(
      t`Не удалось отправить сообщение или открыть чат. Проверьте, что вы не автор объявления, и повторите позже.`
    );
  }
  if (status === 403) {
    return i18n._(t`Чат недоступен (ограничение доступа или блокировка).`);
  }
  return fallback;
}

export function useDetailsAskSellerFlow({ itemId, sellerName, listingTitle, navigation }: Params) {
  const { i18n } = useLingui();
  const queryClient = useQueryClient();
  const askSubmitInFlightRef = useRef(false);

  const navigateToChat = useCallback(
    (chatId: string) => {
      const header = listingTitle.trim() || sellerName;
      navigateToNestedChatDialog(navigation, { chatId, title: header, listingId: itemId });
    },
    [itemId, listingTitle, navigation, sellerName]
  );

  const onSubmitQuestion = useCallback(
    async (message: string, _options?: AskSellerSubmitOptions) => {
      void _options;
      const trimmed = message.trim();
      if (!trimmed || askSubmitInFlightRef.current) return;
      askSubmitInFlightRef.current = true;
      try {
        const created = await chatsApi.createChat(itemId);
        const chatId = String(created.chatId ?? created.id ?? '').trim();
        if (!chatId) {
          throw new Error(MISSING_CHAT_ID);
        }
        await chatsApi.sendMessage(chatId, trimmed);
        void queryClient.invalidateQueries({ queryKey: ['chats', 'list'] });
        void queryClient.invalidateQueries({ queryKey: ['chats', 'messages', chatId] });
        navigateToChat(chatId);
      } catch (err) {
        Alert.alert(i18n._(t`Ошибка`), pickAskSellerErrorMessage(err, i18n));
        throw new Error('ask-seller-submit-failed');
      } finally {
        askSubmitInFlightRef.current = false;
      }
    },
    [i18n, itemId, navigateToChat, queryClient]
  );

  return {
    onSubmitQuestion,
  };
}
