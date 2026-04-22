import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import { chatRealtimeBus } from '@/api/chats/chatRealtimeBus';
import {
  emitChatReadIfConnected,
  emitChatSendMessageIfConnected,
  emitChatTypingIfConnected,
  isSatibChatRealtimeEnabled,
} from '@/api/chats/chatSocketService';
import { generateIdempotencyKey } from '@/utils/idempotencyKey';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { ChatStackParamList } from '@/navigation/types';
import { useAuth } from '@/navigation/auth/AuthContext';
import { useUserMeQuery } from '@/api/users';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { navigateToDetailsFromChatDialog } from '@/navigation/navigate/navigateToDetailsFromChatDialog';

import type { ChatDialogViewProps } from '../ChatDialog.types';
import { filterMessagesByLocalSearch } from '../chatDialogMessageSearch';
import { mapMessageDtoToDialogVm } from '../mapMessageToVm';
import { useChatDialogCustomText } from './useChatDialogCustomText';
import { buildChatSearchModalItems } from '../domain/buildChatSearchModalItems';

const CHAT_SEARCH_ROW_CLEAR = '__clear__';
const CHAT_SEARCH_ROW_NOMATCH = '__nomatch__';
const MESSAGE_SEARCH_PREVIEW_MAX_LEN = 100;
const OUTGOING_TYPING_DEBOUNCE_MS = 450;
const OUTGOING_TYPING_IDLE_STOP_MS = 3000;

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

function isChatSendBlockedError(status: number | null, message: string): boolean {
  if (status !== 403 && status !== 409) return false;
  const m = message.trim().toLowerCase();
  return m.includes('заблок') || m.includes('blocked') || m.includes('block');
}

type ChatDialogNavigation = NativeStackNavigationProp<ChatStackParamList, 'ChatDialog'>;
type ChatDialogRoute = RouteProp<ChatStackParamList, 'ChatDialog'>;

export type UseChatDialogControllerResult = {
  i18n: ReturnType<typeof useLingui>['i18n'];
  chatId: string;
  menuVisible: boolean;
  hideMenu: () => void;
  chatMenuItems: { id: string; label: string }[];
  onMenuSelect: (selectedIds: string[]) => void;
  searchVisible: boolean;
  hideSearch: () => void;
  searchModalItems: { id: string; label: string; subtitle?: string; disabled?: boolean }[];
  messagesSearch: string;
  setMessagesSearch: React.Dispatch<React.SetStateAction<string>>;
  onSearchSubmitSelection: (payload: { selectedIds: string[] }) => void;
  blockConfirmVisible: boolean;
  hideBlockConfirm: () => void;
  blockedVisible: boolean;
  hideBlockedSuccess: () => void;
  sendErrorVisible: boolean;
  sendErrorTitle: string;
  sendErrorPrimaryLabel: string;
  sendErrorSecondaryLabel?: string;
  sendErrorDescription: string;
  hideSendError: () => void;
  onSendErrorSecondaryPress: () => void;
  deleteChatVisible: boolean;
  hideDeleteChat: () => void;
  blockMutationPending: boolean;
  onBlockConfirmPrimaryPress: () => void;
  onBlockedSecondaryPress: () => void;
  archiveChatMutationPending: boolean;
  onDeleteConfirmPrimaryPress: () => void;
  viewProps: ChatDialogViewProps;
};

export function useChatDialogController(): UseChatDialogControllerResult {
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
  const [sendErrorBlockedByMe, setSendErrorBlockedByMe] = useState(false);
  const [draftMessage, setDraftMessage] = useState('');
  const [messagesSearch, setMessagesSearch] = useState('');
  const [scrollToMessageRequest, setScrollToMessageRequest] = useState<{ messageId: string; nonce: number } | null>(
    null
  );
  const scrollJumpNonceRef = useRef(0);
  const LIMIT = 50;
  const outgoingTypingDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const outgoingTypingIdleRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { chatId, title, listingId: listingIdRaw, blockedByMe: blockedByMeParam } = route.params;
  const listingId = (listingIdRaw ?? '').trim();
  const [blockedByMeLocal, setBlockedByMeLocal] = useState<boolean>(() => {
    if (typeof blockedByMeParam === 'boolean') return blockedByMeParam;
    return false;
  });
  const effectiveBlockedByMe = blockedByMeLocal;

  const clearOutgoingTypingTimers = useCallback(() => {
    if (outgoingTypingDebounceRef.current) {
      clearTimeout(outgoingTypingDebounceRef.current);
      outgoingTypingDebounceRef.current = null;
    }
    if (outgoingTypingIdleRef.current) {
      clearTimeout(outgoingTypingIdleRef.current);
      outgoingTypingIdleRef.current = null;
    }
  }, []);

  const flushOutgoingTypingFalse = useCallback(() => {
    clearOutgoingTypingTimers();
    const id = String(chatId).trim();
    if (!id || effectiveBlockedByMe) return;
    emitChatTypingIfConnected({ chatId: id, typing: false });
  }, [chatId, clearOutgoingTypingTimers, effectiveBlockedByMe]);

  const onComposerDraftChange = useCallback(
    (text: string) => {
      setDraftMessage(text);
      if (effectiveBlockedByMe || !String(chatId).trim()) return;
      clearOutgoingTypingTimers();
      if (!isSatibChatRealtimeEnabled()) return;
      const id = String(chatId).trim();
      if (!text.trim()) {
        emitChatTypingIfConnected({ chatId: id, typing: false });
        return;
      }
      outgoingTypingDebounceRef.current = setTimeout(() => {
        outgoingTypingDebounceRef.current = null;
        emitChatTypingIfConnected({ chatId: id, typing: true });
      }, OUTGOING_TYPING_DEBOUNCE_MS);
      outgoingTypingIdleRef.current = setTimeout(() => {
        outgoingTypingIdleRef.current = null;
        emitChatTypingIfConnected({ chatId: id, typing: false });
      }, OUTGOING_TYPING_IDLE_STOP_MS);
    },
    [chatId, clearOutgoingTypingTimers, effectiveBlockedByMe],
  );

  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      setReadSyncNonce((n) => n + 1);
      return () => {
        flushOutgoingTypingFalse();
        showBottomTabs();
      };
    }, [flushOutgoingTypingFalse, hideBottomTabs, showBottomTabs]),
  );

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

  const [companionTypingHint, setCompanionTypingHint] = useState<string | null>(null);
  const typingClearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const unsub = chatRealtimeBus.on('chat:typing', (p) => {
      if (p.chatId !== chatId) return;
      const mine = normalizeChatUserId(myUserId);
      const actor = normalizeChatUserId(p.userId ?? undefined);
      if (mine && actor && actor === mine) return;
      if (typingClearTimerRef.current) {
        clearTimeout(typingClearTimerRef.current);
        typingClearTimerRef.current = null;
      }
      if (!p.typing) {
        setCompanionTypingHint(null);
        return;
      }
      setCompanionTypingHint(i18n._(t`Собеседник печатает…`));
      typingClearTimerRef.current = setTimeout(() => {
        setCompanionTypingHint(null);
        typingClearTimerRef.current = null;
      }, 4000);
    });
    return () => {
      unsub();
      if (typingClearTimerRef.current) clearTimeout(typingClearTimerRef.current);
    };
  }, [chatId, i18n, myUserId]);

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
    const mergedDesc = pages.flat();
    const asc = [...mergedDesc].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    return asc;
  }, [messagesQuery.data]);

  const searchMatchDtos = useMemo(
    () => filterMessagesByLocalSearch(flatMessages, messagesSearch),
    [flatMessages, messagesSearch]
  );

  const searchModalItems = useMemo(
    () =>
      buildChatSearchModalItems({
        query: messagesSearch,
        matches: searchMatchDtos.map((dto) => {
          const vm = mapMessageDtoToDialogVm(dto, myUserId);
          return { id: dto.id, text: vm.text, timeText: vm.timeText };
        }),
        clearRowId: CHAT_SEARCH_ROW_CLEAR,
        noMatchRowId: CHAT_SEARCH_ROW_NOMATCH,
        clearLabel: i18n._(t`Очистить поиск`),
        noMatchesLabel: i18n._(t`Нет совпадений среди загруженных сообщений`),
        maxPreviewLen: MESSAGE_SEARCH_PREVIEW_MAX_LEN,
      }),
    [i18n, messagesSearch, myUserId, searchMatchDtos]
  );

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
    const cid = String(chatId).trim();
    void (async () => {
      const results = await Promise.allSettled(incomingMessageIds.map((id) => chatsApi.markMessageRead(id)));
      if (cancelled) return;
      if (isSatibChatRealtimeEnabled() && cid) {
        results.forEach((res, idx) => {
          if (res.status === 'fulfilled' && res.value?.ok) {
            emitChatReadIfConnected({ chatId: cid, messageId: incomingMessageIds[idx] });
          }
        });
      }
      invalidateChatsOnRemoteUpdate(qc, chatId);
    })();
    return () => {
      cancelled = true;
    };
  }, [chatId, myUserId, messagesQuery.isSuccess, incomingMessagesFingerprint, readSyncNonce, qc]);

  const sendMutation = useMutation({
    mutationFn: async (content: string) => {
      const tempId = generateIdempotencyKey();
      const id = String(chatId).trim();
      if (isSatibChatRealtimeEnabled() && id) {
        emitChatSendMessageIfConnected({ chatId: id, content, tempId });
      }
      return chatsApi.sendMessage(chatId, content, { tempId });
    },
    onSuccess: () => {
      flushOutgoingTypingFalse();
      void qc.invalidateQueries({ queryKey: ['chats', 'messages', chatId] });
      void qc.invalidateQueries({ queryKey: ['chats', 'list'] });
    },
    onError: (err, content) => {
      setDraftMessage(content);
      const parsed = parseApiError(err, i18n._(t`Не удалось отправить сообщение`));
      const blockedByMeError = isChatSendBlockedError(parsed.status, parsed.message);
      setSendErrorBlockedByMe(blockedByMeError);
      if (blockedByMeError) {
        setBlockedByMeLocal(true);
        writeChatBlockedByMe(qc, chatId, true);
      }
      const message = blockedByMeError ? i18n._(t`Пользователь заблокирован`) : parsed.message;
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

  const onMenuSelect = useCallback(
    (selectedIds: string[]) => {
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
    },
    [chatId, hideMenu, showBlockConfirm, showDeleteChat, showSearch, unblockMutation]
  );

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
      composerStatusHint: companionTypingHint,
      onPressBack,
      onPressMenu,
      onPressTitle: listingId ? onPressListingTitle : undefined,
      titlePressAccessibilityLabel: listingId ? i18n._(t`Открыть объявление`) : undefined,
      titlePressTestID: listingId ? 'chat-dialog-listing-title' : undefined,
      onChangeDraftMessage: onComposerDraftChange,
      onPressSend: () => {
        const text = draftMessage.trim();
        if (!text || !chatId) return;
        flushOutgoingTypingFalse();
        setDraftMessage('');
        sendMutation.mutate(text);
      },
      showComposer: !effectiveBlockedByMe,
    }),
    [
      chatId,
      copy,
      flushOutgoingTypingFalse,
      handleScrollToMessageRequestHandled,
      onComposerDraftChange,
      listingId,
      onPressListingTitle,
      draftMessage,
      companionTypingHint,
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

  const onSearchSubmitSelection = useCallback(
    (payload: { selectedIds: string[] }) => {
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
    },
    [hideSearch]
  );

  return {
    i18n,
    chatId,
    menuVisible,
    hideMenu,
    chatMenuItems,
    onMenuSelect,
    searchVisible,
    hideSearch,
    searchModalItems,
    messagesSearch,
    setMessagesSearch,
    onSearchSubmitSelection,
    blockConfirmVisible,
    hideBlockConfirm,
    blockedVisible,
    hideBlockedSuccess,
    sendErrorVisible,
    sendErrorTitle: sendErrorBlockedByMe ? i18n._(t`Пользователь заблокирован`) : i18n._(t`Сообщение не отправлено`),
    sendErrorPrimaryLabel: sendErrorBlockedByMe ? i18n._(t`ОК`) : i18n._(t`Понятно`),
    sendErrorSecondaryLabel: sendErrorBlockedByMe ? i18n._(t`Разблокировать`) : undefined,
    sendErrorDescription,
    hideSendError,
    onSendErrorSecondaryPress: () => {
      hideSendError();
      if (!chatId.trim()) return;
      unblockMutation.mutate();
    },
    deleteChatVisible,
    hideDeleteChat,
    blockMutationPending: blockMutation.isPending,
    onBlockConfirmPrimaryPress: () => {
      if (!chatId.trim()) return;
      blockMutation.mutate();
    },
    onBlockedSecondaryPress: () => {
      hideBlockedSuccess();
      if (!chatId.trim()) return;
      archiveChatMutation.mutate();
    },
    archiveChatMutationPending: archiveChatMutation.isPending,
    onDeleteConfirmPrimaryPress: () => {
      if (!chatId.trim()) return;
      archiveChatMutation.mutate();
    },
    viewProps,
  };
}

