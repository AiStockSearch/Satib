import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import type { AppRestyleTheme } from '@/theme';
import { parseApiError } from '@/api/http/httpError';
import {
  chatsApi,
  invalidateChatsOnRemoteUpdate,
  isChatActionNotSupportedHttpStatus,
  readChatBlockedByMe,
  writeChatBlockedByMe,
} from '@/api/chats';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { ActionModal } from '@/components/Modal/ActionModal';
import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import { StatusModal } from '@/components/Modal/StatusModal';
import { getSatibServerBaseUrl } from '@/api/config';
import { startChatsRealtime } from '@/api/chats/chatsRealtime';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { ChatStackParamList } from '@/navigation/types';
import { useAuth } from '@/navigation/auth/AuthContext';
import { useUserMeQuery } from '@/api/users';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';

import { ChatDialogView } from './ChatDialog.screen';
import type { ChatDialogViewProps } from './ChatDialog.types';
import { filterMessagesByLocalSearch } from './chatDialogMessageSearch';
import { mapMessageDtoToDialogVm } from './mapMessageToVm';
import { useChatDialogCustomText } from './hooks/useChatDialogCustomText';
import { navigateToDetailsFromChatDialog } from '@/navigation/navigateToDetailsFromChatDialog';

const CHAT_SEARCH_ROW_CLEAR = '__clear__';
const CHAT_SEARCH_ROW_NOMATCH = '__nomatch__';
const MESSAGE_SEARCH_PREVIEW_MAX_LEN = 100;

const CHAT_DIALOG_MENU_IDS = {
  SEARCH_MESSAGES: 'search-messages',
  BLOCK_USER: 'block-user',
  UNBLOCK_USER: 'unblock-user',
  DELETE_CHAT: 'delete-chat',
} as const;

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
  const copy = useChatDialogCustomText();
  const [readSyncNonce, setReadSyncNonce] = useState(0);
  const { visible: menuVisible, show: showMenu, hide: hideMenu } = useModalVisible();
  const { visible: blockConfirmVisible, show: showBlockConfirm, hide: hideBlockConfirm } = useModalVisible();
  const { visible: blockedVisible, show: showBlockedSuccess, hide: hideBlockedSuccess } = useModalVisible();
  const { visible: deleteChatVisible, show: showDeleteChat, hide: hideDeleteChat } = useModalVisible();
  const { visible: searchVisible, show: showSearch, hide: hideSearch } = useModalVisible();
  const { visible: sendErrorVisible, show: showSendError, hide: hideSendError } = useModalVisible();
  const [sendErrorDescription, setSendErrorDescription] = useState('');
  const [draftMessage, setDraftMessage] = useState('');
  const [messagesSearch, setMessagesSearch] = useState('');
  const [scrollToMessageRequest, setScrollToMessageRequest] = useState<{
    messageId: string;
    nonce: number;
  } | null>(null);
  const scrollJumpNonceRef = useRef(0);
  const LIMIT = 50;

  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      setReadSyncNonce((n) => n + 1);
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs])
  );

  const { chatId, title, listingId: listingIdRaw, blockedByMe: blockedByMeParam } = route.params;
  const listingId = (listingIdRaw ?? '').trim();
  const [blockedByMeLocal, setBlockedByMeLocal] = useState<boolean>(() => {
    if (typeof blockedByMeParam === 'boolean') return blockedByMeParam;
    return false;
  });
  const effectiveBlockedByMe = blockedByMeLocal;

  useEffect(() => {
    const fromQuery = readChatBlockedByMe(qc, chatId);
    if (typeof fromQuery === 'boolean') {
      setBlockedByMeLocal(fromQuery);
      return;
    }
    if (typeof blockedByMeParam === 'boolean') {
      setBlockedByMeLocal(blockedByMeParam);
    }
  }, [blockedByMeParam, chatId, qc]);

  useEffect(() => {
    if (String(chatId).trim().length > 0) return;
    showBriefHintToast(i18n._(t`Не удалось открыть чат`));
    navigation.replace(APP_ROUTER.Chats as 'Chats');
  }, [chatId, i18n, navigation]);

  React.useEffect(() => {
    const enabled = String(process.env.EXPO_PUBLIC_SATIB_CHAT_REALTIME ?? '').trim() === '1';
    const baseUrl = getSatibServerBaseUrl();
    const stop = startChatsRealtime({ enabled, serverUrl: baseUrl, queryClient: qc });
    return () => stop?.();
  }, [qc]);

  const messagesQuery = useInfiniteQuery({
    queryKey: ['chats', 'messages', chatId],
    enabled: chatId.length > 0,
    initialPageParam: '' as string,
    queryFn: ({ pageParam }) =>
      chatsApi.getMessages(chatId, {
        order: 'desc',
        limit: LIMIT,
        cursor: pageParam || undefined,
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

  const searchMatchDtos = useMemo(
    () => filterMessagesByLocalSearch(flatMessages, messagesSearch),
    [flatMessages, messagesSearch]
  );

  const searchModalItems = useMemo(() => {
    const q = messagesSearch.trim();
    if (!q) return [];

    const matchRows = searchMatchDtos.map((dto) => {
      const vm = mapMessageDtoToDialogVm(dto, myUserId);
      const raw = vm.text;
      const label =
        raw.length > MESSAGE_SEARCH_PREVIEW_MAX_LEN
          ? `${raw.slice(0, MESSAGE_SEARCH_PREVIEW_MAX_LEN - 1)}…`
          : raw;
      return { id: dto.id, label, subtitle: vm.timeText };
    });

    const clearRow = { id: CHAT_SEARCH_ROW_CLEAR, label: i18n._(t`Очистить поиск`) };

    if (matchRows.length === 0) {
      return [
        {
          id: CHAT_SEARCH_ROW_NOMATCH,
          label: i18n._(t`Нет совпадений среди загруженных сообщений`),
          disabled: true,
        },
        clearRow,
      ];
    }

    return [...matchRows, clearRow];
  }, [i18n, messagesSearch, myUserId, searchMatchDtos]);

  const handleScrollToMessageRequestHandled = useCallback(() => {
    setScrollToMessageRequest(null);
  }, []);

  const incomingMessageIds = useMemo(() => {
    const mine = normalizeChatUserId(myUserId);
    if (!mine) return [] as string[];
    return flatMessages
      .filter((m) => normalizeChatUserId(m.senderId) !== mine)
      .map((m) => m.id);
  }, [flatMessages, myUserId]);

  const incomingMessagesFingerprint = useMemo(() => {
    if (incomingMessageIds.length === 0) return `${chatId}:0`;
    const head = incomingMessageIds[0];
    const tail = incomingMessageIds[incomingMessageIds.length - 1];
    return `${chatId}:${incomingMessageIds.length}:${head}:${tail}`;
  }, [chatId, incomingMessageIds.length, incomingMessageIds[0], incomingMessageIds[incomingMessageIds.length - 1]]);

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
  }, [chatId, myUserId, messagesQuery.isSuccess, incomingMessagesFingerprint, readSyncNonce, qc]);

  const sendMutation = useMutation({
    mutationFn: (content: string) => chatsApi.sendMessage(chatId, content),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['chats', 'messages', chatId] });
      void qc.invalidateQueries({ queryKey: ['chats', 'list'] });
    },
    onError: (err, content) => {
      setDraftMessage(content);
      const { message } = parseApiError(err, i18n._(t`Не удалось отправить сообщение`));
      setSendErrorDescription(message);
      showSendError();
    },
  });

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate(APP_ROUTER.Chats);
  }, [navigation]);

  const onPressListingTitle = useCallback(() => {
    if (!listingId) return;
    navigateToDetailsFromChatDialog({ itemId: listingId, title });
  }, [listingId, title]);

  const blockMutation = useMutation({
    mutationFn: () => chatsApi.blockUser(chatId),
    onSuccess: (result) => {
      hideBlockConfirm();
      const nextBlocked = typeof result?.blocked === 'boolean' ? result.blocked : true;
      setBlockedByMeLocal(nextBlocked);
      writeChatBlockedByMe(qc, chatId, nextBlocked);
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

  const unblockMutation = useMutation({
    mutationFn: () => chatsApi.unblockUser(chatId),
    onSuccess: (result) => {
      const nextBlocked = typeof result?.blocked === 'boolean' ? result.blocked : false;
      setBlockedByMeLocal(nextBlocked);
      writeChatBlockedByMe(qc, chatId, nextBlocked);
      invalidateChatsOnRemoteUpdate(qc, chatId);
    },
    onError: (err) => {
      if (isChatActionNotSupportedHttpStatus(err)) {
        showBriefHintToast(i18n._(t`Функция будет доступна после обновления сервера`));
      } else {
        showBriefHintToast(i18n._(t`Не удалось разблокировать пользователя. Попробуйте снова`));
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
    if (selected === CHAT_DIALOG_MENU_IDS.SEARCH_MESSAGES) {
      showSearch();
      return;
    }
    if (selected === CHAT_DIALOG_MENU_IDS.BLOCK_USER) {
      showBlockConfirm();
      return;
    }
    if (selected === CHAT_DIALOG_MENU_IDS.UNBLOCK_USER) {
      if (!chatId.trim()) return;
      unblockMutation.mutate();
      return;
    }
    if (selected === CHAT_DIALOG_MENU_IDS.DELETE_CHAT) {
      showDeleteChat();
    }
  }, [chatId, hideMenu, showBlockConfirm, showDeleteChat, showSearch, unblockMutation]);

  const chatMenuItems = useMemo(
    () => [
      { id: CHAT_DIALOG_MENU_IDS.SEARCH_MESSAGES, label: i18n._(t`Поиск по сообщениям`) },
      {
        id: effectiveBlockedByMe ? CHAT_DIALOG_MENU_IDS.UNBLOCK_USER : CHAT_DIALOG_MENU_IDS.BLOCK_USER,
        label: effectiveBlockedByMe ? i18n._(t`Разблокировать пользователя`) : i18n._(t`Заблокировать пользователя`),
      },
      { id: CHAT_DIALOG_MENU_IDS.DELETE_CHAT, label: i18n._(t`Удалить чат`) },
    ],
    [effectiveBlockedByMe, i18n]
  );

  const tailMessageId = flatMessages.length ? flatMessages[flatMessages.length - 1]?.id : undefined;

  const viewProps = useMemo<ChatDialogViewProps>(
    () => ({
      screenBg: theme.colors.chatDialogScreenCanvas,
      title: title || i18n._(t`Чат`),
      copy,
      messages: flatMessages.map((dto) => mapMessageDtoToDialogVm(dto, myUserId)),
      tailMessageId,
      scrollToMessageRequest,
      onScrollToMessageRequestHandled: handleScrollToMessageRequestHandled,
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
      showComposer: !effectiveBlockedByMe,
    }),
    [
      chatId,
      copy,
      handleScrollToMessageRequestHandled,
      listingId,
      onPressListingTitle,
      draftMessage,
      flatMessages,
      tailMessageId,
      scrollToMessageRequest,
      myUserId,
      messagesQuery.fetchNextPage,
      messagesQuery.hasNextPage,
      messagesQuery.isFetchingNextPage,
      messagesSearch,
      onPressBack,
      onPressMenu,
      i18n,
      title,
      sendMutation,
      effectiveBlockedByMe,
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
        items={searchModalItems}
        selectedIds={[]}
        searchValue={messagesSearch}
        onSearchChange={setMessagesSearch}
        onClose={hideSearch}
        optionTestIDPrefix='chat-dialog-msg-search'
        onSubmitSelection={(payload) => {
          const id = payload.selectedIds[0];
          if (id === CHAT_SEARCH_ROW_CLEAR) {
            setMessagesSearch('');
            hideSearch();
            return;
          }
          if (!id || id === CHAT_SEARCH_ROW_NOMATCH) return;
          scrollJumpNonceRef.current += 1;
          setScrollToMessageRequest({ messageId: id, nonce: scrollJumpNonceRef.current });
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
        secondaryButtonLabel={i18n._(t`В архив`)}
        onSecondaryPress={() => {
          hideBlockedSuccess();
          if (!chatId.trim()) return;
          archiveChatMutation.mutate();
        }}
        onClose={hideBlockedSuccess}
        testIDPrefix='chat-block-user-success-modal'
      />
      <StatusModal
        visible={sendErrorVisible}
        title={i18n._(t`Сообщение не отправлено`)}
        description={sendErrorDescription}
        buttonLabel={i18n._(t`Понятно`)}
        onClose={hideSendError}
        iconType='error'
        testIDPrefix='chat-send-error-modal'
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

