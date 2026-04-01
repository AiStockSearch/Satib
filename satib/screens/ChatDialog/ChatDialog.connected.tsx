import React, { memo, useCallback, useMemo, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

import { useTheme } from '@shopify/restyle';
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import type { AppRestyleTheme } from '@/theme';
import { ActionModal } from '@/components/Modal/ActionModal';
import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import { StatusModal } from '@/components/Modal/StatusModal';
import type { ChatStackParamList } from '@/navigation/types';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { chatsApi, type MessageDto } from '@/api/chats';
import { getSatibServerBaseUrl } from '@/api/config';
import { startChatsRealtime } from '@/api/chats/chatsRealtime';

import { ChatDialogView } from './ChatDialog.screen';
import type { ChatDialogMessageModel, ChatDialogViewProps } from './ChatDialog.types';

type ChatDialogNavigation = NativeStackNavigationProp<ChatStackParamList, 'ChatDialog'>;
type ChatDialogRoute = RouteProp<ChatStackParamList, 'ChatDialog'>;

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
  const { visible: searchVisible, show: showSearch, hide: hideSearch } = useModalVisible();
  const [draftMessage, setDraftMessage] = useState('');
  const [messagesSearch, setMessagesSearch] = useState('');
  const LIMIT = 50;

  const chatId = route.params?.chatId ?? '';

  React.useEffect(() => {
    const enabled = String(process.env.EXPO_PUBLIC_SATIB_CHAT_REALTIME ?? '').trim() === '1';
    const baseUrl = getSatibServerBaseUrl();
    const stop = startChatsRealtime({ enabled, serverUrl: baseUrl, queryClient: qc });
    return () => stop?.();
  }, [qc]);

  const messagesQuery = useInfiniteQuery({
    queryKey: ['chats', 'messages', chatId, { search: messagesSearch }],
    enabled: chatId.length > 0,
    initialPageParam: '' as string,
    queryFn: ({ pageParam }) =>
      chatsApi.getMessages(chatId, {
        order: 'desc',
        limit: LIMIT,
        cursor: pageParam || undefined,
        search: messagesSearch || undefined,
      }),
    getNextPageParam: (lastPage) => {
      if (lastPage.length < LIMIT) return undefined;
      const oldest = lastPage[lastPage.length - 1];
      return oldest?.createdAt ?? undefined;
    },
    retry: 1,
    staleTime: 10_000,
  });

  const flatMessages = useMemo(() => {
    const pages = messagesQuery.data?.pages ?? [];
    // We fetch desc pages; merge and present asc.
    const mergedDesc = pages.flat();
    const asc = [...mergedDesc].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    return asc;
  }, [messagesQuery.data]);

  const sendMutation = useMutation({
    mutationFn: (content: string) => chatsApi.sendMessage(chatId, content),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['chats', 'messages', chatId] });
      void qc.invalidateQueries({ queryKey: ['chats', 'list'] });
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
    if (selected === 'search-messages') {
      showSearch();
      return;
    }
    if (selected === 'block-user') {
      showBlockConfirm();
      return;
    }
    if (selected === 'delete-chat') {
      showDeleteChat();
    }
  }, [hideMenu, showBlockConfirm, showDeleteChat, showSearch]);

  const viewProps = useMemo<ChatDialogViewProps>(
    () => ({
      screenBg: theme.colors.chatDialogScreenCanvas,
      title: route.params?.title ?? 'Чат',
      messages: flatMessages.map(mapMessageToVm),
      messagesSearchQuery: messagesSearch,
      canLoadMore: Boolean(messagesQuery.hasNextPage),
      isLoadingMore: Boolean(messagesQuery.isFetchingNextPage),
      onLoadMore: () => {
        if (!messagesQuery.hasNextPage || messagesQuery.isFetchingNextPage) return;
        void messagesQuery.fetchNextPage();
      },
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
    [
      chatId,
      draftMessage,
      flatMessages,
      messagesQuery.fetchNextPage,
      messagesQuery.hasNextPage,
      messagesQuery.isFetchingNextPage,
      messagesSearch,
      onPressBack,
      onPressMenu,
      route.params?.title,
      sendMutation,
      theme.colors.chatDialogScreenCanvas,
    ]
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
          { id: 'search-messages', label: 'Поиск по сообщениям' },
          { id: 'block-user', label: 'Заблокировать пользователя' },
          { id: 'delete-chat', label: 'Удалить чат' },
        ]}
        onClose={hideMenu}
        onChangeSelection={onMenuSelect}
      />
      <SearchableListModal
        visible={searchVisible}
        title='Поиск по сообщениям'
        closeLabel='Закрыть'
        submitLabel='Применить'
        mode='single'
        searchEnabled
        items={messagesSearch.trim().length ? [{ id: '__clear__', label: 'Очистить поиск' }] : []}
        selectedIds={[]}
        searchValue={messagesSearch}
        onSearchChange={setMessagesSearch}
        onClose={hideSearch}
        onSubmitSelection={(payload) => {
          if (payload.selectedIds[0] === '__clear__') setMessagesSearch('');
          hideSearch();
        }}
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

