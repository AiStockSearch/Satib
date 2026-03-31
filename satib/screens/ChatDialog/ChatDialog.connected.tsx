import React, { memo, useCallback, useMemo, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

import { useTheme } from '@shopify/restyle';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { AppRestyleTheme } from '@/theme';
import { ActionModal } from '@/components/Modal/ActionModal';
import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import { StatusModal } from '@/components/Modal/StatusModal';
import type { ChatStackParamList } from '@/navigation/types';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { chatsApi, type MessageDto } from '@/api/chats';

import { ChatDialogView } from './ChatDialog.screen';
import type { ChatDialogMessageModel, ChatDialogViewProps } from './ChatDialog.types';

type ChatDialogNavigation = NativeStackNavigationProp<ChatStackParamList, 'ChatDialog'>;
type ChatDialogRoute = RouteProp<ChatStackParamList, 'ChatDialog'>;

const messagesMock: ChatDialogMessageModel[] = [
  {
    id: '1',
    text: 'Здравствуйте! А какая модель колонки?',
    timeText: '18:12',
    isMine: false,
  },
  {
    id: '2',
    text: 'Добрый день!',
    timeText: '18:16',
    isMine: true,
  },
  {
    id: '3',
    text: 'JBL PartyBox 310, обладают мощным звуком и хорошей функциональностью.',
    timeText: '18:16',
    isMine: true,
  },
];

function formatTimeHHmm(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function mapMessageToVm(dto: MessageDto): ChatDialogMessageModel {
  return {
    id: dto.id,
    text: dto.content ?? '',
    timeText: formatTimeHHmm(dto.createdAt),
    // В моках пока нет текущего userId: используем senderId сравнение позже, сейчас эвристика.
    isMine: false,
  };
}

export const ChatDialogScreen = memo(function ChatDialogScreen() {
  const navigation = useNavigation<ChatDialogNavigation>();
  const route = useRoute<ChatDialogRoute>();
  const theme = useTheme<AppRestyleTheme>();
  const qc = useQueryClient();
  const { visible: menuVisible, show: showMenu, hide: hideMenu } = useModalVisible();
  const { visible: blockConfirmVisible, show: showBlockConfirm, hide: hideBlockConfirm } = useModalVisible();
  const { visible: blockedVisible, show: showBlockedSuccess, hide: hideBlockedSuccess } = useModalVisible();
  const { visible: deleteChatVisible, show: showDeleteChat, hide: hideDeleteChat } = useModalVisible();
  const [draftMessage, setDraftMessage] = useState('');

  const chatId = route.params?.chatId ?? '';

  const messagesQuery = useQuery({
    queryKey: ['chats', 'messages', chatId],
    enabled: chatId.length > 0,
    queryFn: () => chatsApi.getMessages(chatId),
    retry: 1,
    staleTime: 10_000,
  });

  const sendMutation = useMutation({
    mutationFn: (content: string) => chatsApi.sendMessage(chatId, content),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['chats', 'messages', chatId] });
    },
  });

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Chats');
  }, [navigation]);

  const onPressMenu = useCallback(() => {
    showMenu();
  }, [showMenu]);

  const onMenuSelect = useCallback((selectedIds: string[]) => {
    const selected = selectedIds[0];
    hideMenu();
    if (selected === 'block-user') {
      showBlockConfirm();
      return;
    }
    if (selected === 'delete-chat') {
      showDeleteChat();
    }
  }, [hideMenu, showBlockConfirm, showDeleteChat]);

  const viewProps = useMemo<ChatDialogViewProps>(
    () => ({
      screenBg: theme.colors.chatDialogScreenCanvas,
      title: route.params?.title ?? 'Чат',
      messages: (messagesQuery.data ?? []).map(mapMessageToVm).length ? (messagesQuery.data ?? []).map(mapMessageToVm) : messagesMock,
      draftMessage,
      onPressBack,
      onPressMenu,
      onChangeDraftMessage: setDraftMessage,
      onPressSend: () => {
        const text = draftMessage.trim();
        if (!text || !chatId) return;
        setDraftMessage('');
        sendMutation.mutate(text);
      },
    }),
    [chatId, draftMessage, messagesQuery.data, onPressBack, onPressMenu, route.params?.title, sendMutation, theme.colors.chatDialogScreenCanvas]
  );

  return (
    <>
      <ChatDialogView {...viewProps} />
      <SearchableListModal
        visible={menuVisible}
        title='Действия с чатом'
        closeLabel='Закрыть'
        mode='single'
        searchEnabled={false}
        items={[
          { id: 'block-user', label: 'Заблокировать пользователя' },
          { id: 'delete-chat', label: 'Удалить чат' },
        ]}
        onClose={hideMenu}
        onChangeSelection={onMenuSelect}
      />
      <ActionModal
        visible={blockConfirmVisible}
        title='Заблокировать пользователя?'
        description='После блокировки вы больше не сможете получать сообщения от этого пользователя'
        primaryLabel='Заблокировать'
        secondaryLabel='Отмена'
        onPrimaryPress={() => {
          hideBlockConfirm();
          showBlockedSuccess();
        }}
        onSecondaryPress={hideBlockConfirm}
        testIDPrefix='chat-block-user-modal'
      />
      <StatusModal
        visible={blockedVisible}
        title='Пользователь заблокирован'
        description='Вы всегда можете разблокировать его в настройках чата'
        buttonLabel='Готово'
        onClose={hideBlockedSuccess}
        testIDPrefix='chat-block-user-success-modal'
      />
      <ActionModal
        visible={deleteChatVisible}
        title='Удалить чат?'
        description='После удаления вы не сможете восстановить переписку'
        primaryLabel='Удалить'
        secondaryLabel='Отмена'
        onPrimaryPress={() => {
          hideDeleteChat();
          onPressBack();
        }}
        onSecondaryPress={hideDeleteChat}
        testIDPrefix='chat-delete-modal'
      />
    </>
  );
});

