import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useRef, useState } from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { Alert } from 'react-native';

import type { AppStackParamList } from '@/navigation/types';
import { navigateToNestedChatDialog } from '@/navigation/navigateToNestedChatDialog';
import { chatsApi } from '@/api/chats';

import type { AskSellerSubmitOptions } from '../Details.types';

type Params = {
  itemId: string;
  sellerName: string;
  navigation: NativeStackNavigationProp<AppStackParamList, 'Details'>;
};

export function useDetailsAskSellerFlow({ itemId, sellerName, navigation }: Params) {
  const { i18n } = useLingui();
  const [askSuccessModalVisible, setAskSuccessModalVisible] = useState(false);
  const [askFlowChatId, setAskFlowChatId] = useState<string | null>(null);
  const askSubmitInFlightRef = useRef(false);

  const navigateToChat = useCallback(
    (chatId: string) => {
      navigateToNestedChatDialog(navigation, { chatId, title: sellerName });
    },
    [navigation, sellerName]
  );

  const onOpenQuestionThread = useCallback(() => {
    const chatId = askFlowChatId;
    if (!chatId) {
      Alert.alert(
        i18n._(t`Чат недоступен`),
        i18n._(t`Не удалось определить чат. Откройте чат через кнопку «Написать».`)
      );
      return;
    }
    navigateToChat(chatId);
    setAskFlowChatId(null);
  }, [askFlowChatId, i18n, navigateToChat]);

  const onSubmitQuestion = useCallback(
    async (message: string, options?: AskSellerSubmitOptions) => {
      const trimmed = message.trim();
      if (!trimmed || askSubmitInFlightRef.current) return;
      askSubmitInFlightRef.current = true;
      try {
        const created = await chatsApi.createChat(itemId);
        const chatId = String(created.chatId ?? created.id ?? '').trim();
        if (!chatId) {
          throw new Error('missing-chat-id');
        }
        await chatsApi.sendMessage(chatId, trimmed);
        if (options?.openChatAfterSend) {
          navigateToChat(chatId);
          return;
        }
        setAskFlowChatId(chatId);
        setAskSuccessModalVisible(true);
      } catch {
        Alert.alert(
          i18n._(t`Ошибка`),
          i18n._(t`Не удалось отправить сообщение. Попробуйте ещё раз.`)
        );
        throw new Error('ask-seller-submit-failed');
      } finally {
        askSubmitInFlightRef.current = false;
      }
    },
    [i18n, itemId, navigateToChat]
  );

  return {
    askSuccessModalVisible,
    setAskSuccessModalVisible,
    setAskFlowChatId,
    onOpenQuestionThread,
    onSubmitQuestion,
  };
}
