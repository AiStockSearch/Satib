import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import type { AppRestyleTheme } from '@/theme';
import {
  chatsApi,
  invalidateChatsOnRemoteUpdate,
  isChatActionNotSupportedHttpStatus,
} from '@/api/chats';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { ActionModal } from '@/components/Modal/ActionModal';
import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import { StatusModal } from '@/components/Modal/StatusModal';
import { getSatibServerBaseUrl } from '@/api/config';
import { startChatsRealtime } from '@/api/chats/chatsRealtime';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList, ChatStackParamList } from '@/navigation/types';
import { useAuth } from '@/navigation/auth/AuthContext';
import { useUserMeQuery } from '@/api/users';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';

import { ChatDialogView } from './ChatDialog.screen';
import type { ChatDialogViewProps } from './ChatDialog.types';
import { mapMessageDtoToDialogVm } from './mapMessageToVm';

function normalizeChatUserId(id: string | null | undefined): string | null {
  const s = id != null ? String(id).trim() : '';
  return s.length > 0 ? s : null;
}

type ChatDialogNavigation = NativeStackNavigationProp<ChatStackParamList, 'ChatDialog'>;
type ChatDialogRoute = RouteProp<ChatStackParamList, 'ChatDialog'>;

export const ChatDialogScreen = memo(function ChatDialogScreen() {
  const { i18n } = useLingui();
  const navigation = useNavigation<ChatDialogNavigation>();
  const route = useRoute<ChatDialogRoute>();
  const theme = useTheme<AppRestyleTheme>();
  const qc = useQueryClient();
  const { isSignedIn } = useAuth();
  const meQuery = useUserMeQuery({ enabled: isSignedIn });
  const myUserId = meQuery.data?.id;
  const [readSyncNonce, setReadSyncNonce] = useState(0);
  const { visible: menuVisible, show: showMenu, hide: hideMenu } = useModalVisible();
  const { visible: blockConfirmVisible, show: showBlockConfirm, hide: hideBlockConfirm } = useModalVisible();
  const { visible: blockedVisible, show: showBlockedSuccess, hide: hideBlockedSuccess } = useModalVisible();
  const { visible: deleteChatVisible, show: showDeleteChat, hide: hideDeleteChat } = useModalVisible();
  const { visible: searchVisible, show: showSearch, hide: hideSearch } = useModalVisible();
  const [draftMessage, setDraftMessage] = useState('');
  const [messagesSearch, setMessagesSearch] = useState('');
  const LIMIT = 50;

  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      setReadSyncNonce((n) => n + 1);
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs])
  );

  const chatId = route.params?.chatId ?? '';
  const listingId = (route.params?.listingId ?? '').trim();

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

  const incomingMessageIds = useMemo(() => {
    const mine = normalizeChatUserId(myUserId);
    if (!mine) return [] as string[];
    return flatMessages
      .filter((m) => normalizeChatUserId(m.senderId) !== mine)
      .map((m) => m.id);
  }, [flatMessages, myUserId]);

  const incomingMessagesKey = useMemo(
    () => `${chatId}:${incomingMessageIds.join('|')}`,
    [chatId, incomingMessageIds]
  );

  useEffect(() => {
    if (!chatId || !normalizeChatUserId(myUserId) || !messagesQuery.isSuccess || incomingMessageIds.length === 0) {
      return;
    }
    let cancelled = false;
    void (async () => {
      await Promise.allSettled(incomingMessageIds.map((id) => chatsApi.markMessageRead(id)));
      if (!cancelled) {
        invalidateChatsOnRemoteUpdate(qc, chatId);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chatId, myUserId, messagesQuery.isSuccess, incomingMessagesKey, readSyncNonce, qc, incomingMessageIds]);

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

  const onPressListingTitle = useCallback(() => {
    if (!listingId) return;
    const parent = navigation.getParent<NativeStackNavigationProp<AppStackParamList>>();
    parent?.navigate(APP_ROUTER.Details, {
      itemId: listingId,
      title: route.params?.title,
    });
  }, [listingId, navigation, route.params?.title]);

  const blockMutation = useMutation({
    mutationFn: () => chatsApi.blockUser(chatId),
    onSuccess: () => {
      hideBlockConfirm();
      showBlockedSuccess();
      invalidateChatsOnRemoteUpdate(qc, chatId);
    },
    onError: (err) => {
      hideBlockConfirm();
      if (isChatActionNotSupportedHttpStatus(err)) {
        showBriefHintToast(i18n._(t`Функция будет доступна после обновления сервера`));
      } else {
        showBriefHintToast(i18n._(t`Не удалось заблокировать пользователя. Попробуйте снова`));
      }
    },
  });

  const archiveChatMutation = useMutation({
    mutationFn: () => chatsApi.patchChatState(chatId, { archive: true }),
    onSuccess: () => {
      hideDeleteChat();
      invalidateChatsOnRemoteUpdate(qc, chatId);
      onPressBack();
    },
    onError: (err) => {
      hideDeleteChat();
      if (isChatActionNotSupportedHttpStatus(err)) {
        showBriefHintToast(i18n._(t`Функция будет доступна после обновления сервера`));
      } else {
        showBriefHintToast(i18n._(t`Не удалось архивировать чат. Попробуйте снова`));
      }
    },
  });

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

  const chatMenuItems = useMemo(
    () => [
      { id: 'search-messages', label: i18n._(t`Поиск по сообщениям`) },
      { id: 'block-user', label: i18n._(t`Заблокировать пользователя`) },
      { id: 'delete-chat', label: i18n._(t`Удалить чат`) },
    ],
    [i18n]
  );

  const tailMessageId = flatMessages.length ? flatMessages[flatMessages.length - 1]?.id : undefined;

  const viewProps = useMemo<ChatDialogViewProps>(
    () => ({
      screenBg: theme.colors.chatDialogScreenCanvas,
      title: route.params?.title ?? i18n._(t`Чат`),
      messages: flatMessages.map((dto) => mapMessageDtoToDialogVm(dto, myUserId)),
      tailMessageId,
      attachmentActionsEnabled: false,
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
      onPressTitle: listingId ? onPressListingTitle : undefined,
      titlePressAccessibilityLabel: listingId ? i18n._(t`Открыть объявление`) : undefined,
      titlePressTestID: listingId ? 'chat-dialog-listing-title' : undefined,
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
      listingId,
      onPressListingTitle,
      draftMessage,
      flatMessages,
      tailMessageId,
      myUserId,
      messagesQuery.fetchNextPage,
      messagesQuery.hasNextPage,
      messagesQuery.isFetchingNextPage,
      messagesSearch,
      onPressBack,
      onPressMenu,
      i18n,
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
        title={i18n._(t`Действия с чатом`)}
        closeLabel={i18n._(t`Закрыть`)}
        mode='single'
        searchEnabled={false}
        items={chatMenuItems}
        onClose={hideMenu}
        onChangeSelection={onMenuSelect}
      />
      <SearchableListModal
        visible={searchVisible}
        title={i18n._(t`Поиск по сообщениям`)}
        closeLabel={i18n._(t`Закрыть`)}
        submitLabel={i18n._(t`Применить`)}
        mode='single'
        searchEnabled
        items={
          messagesSearch.trim().length
            ? [{ id: '__clear__', label: i18n._(t`Очистить поиск`) }]
            : []
        }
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
        title={i18n._(t`Заблокировать пользователя?`)}
        description={i18n._(
          t`После блокировки вы больше не сможете получать сообщения от этого пользователя`
        )}
        primaryLabel={i18n._(t`Заблокировать`)}
        secondaryLabel={i18n._(t`Отмена`)}
        primaryLoading={blockMutation.isPending}
        onPrimaryPress={() => {
          if (!chatId.trim()) return;
          blockMutation.mutate();
        }}
        onSecondaryPress={hideBlockConfirm}
        testIDPrefix='chat-block-user-modal'
      />
      <StatusModal
        visible={blockedVisible}
        title={i18n._(t`Пользователь заблокирован`)}
        description={i18n._(t`Вы всегда можете разблокировать его в настройках чата`)}
        buttonLabel={i18n._(t`Готово`)}
        onClose={hideBlockedSuccess}
        testIDPrefix='chat-block-user-success-modal'
      />
      <ActionModal
        visible={deleteChatVisible}
        title={i18n._(t`Удалить чат?`)}
        description={i18n._(t`Чат будет скрыт (архив). Восстановление — через список чатов, если поддерживает сервер.`)}
        primaryLabel={i18n._(t`Удалить`)}
        secondaryLabel={i18n._(t`Отмена`)}
        primaryLoading={archiveChatMutation.isPending}
        onPrimaryPress={() => {
          if (!chatId.trim()) return;
          archiveChatMutation.mutate();
        }}
        onSecondaryPress={hideDeleteChat}
        testIDPrefix='chat-delete-modal'
      />
    </>
  );
});

