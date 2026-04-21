import { useCallback, useEffect, useMemo, useState } from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { ChatStackParamList } from '@/navigation/types';
import { navigateToHomeFeedFromChatStack } from '@/navigation/navigate/navigateToHomeFeedFromChatStack';
import { navigateToNotificationsFromChatStack } from '@/navigation/navigate/navigateToNotificationsFromChatStack';
import { chatsApi } from '@/api/chats';
import { startChatsRealtime } from '@/api/chats/chatsRealtime';
import { getSatibServerBaseUrl } from '@/api/config';
import { useNotificationUnreadCountQuery } from '@/api/notification';
import { useAuth } from '@/navigation/auth/AuthContext';
import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import type { ChatItemModel, ChatsFilterId, ChatsViewProps } from '../Chats.types';
import { isChatsFilterId } from '../Chats.types';
import { mapChatToVm } from '../domain/chatListVmMapper';
import { useChatCompanionTitles } from './useChatCompanionTitles';
import type { ChatsCopy } from './useChatsCopy';

export type UseChatsControllerParams = {
  navigation: NativeStackNavigationProp<ChatStackParamList>;
  copy: ChatsCopy;
  screenBg: string;
};

export type UseChatsControllerResult = {
  viewProps: ChatsViewProps;
  filterModal: {
    visible: boolean;
    title: string;
    closeLabel: string;
    items: Array<{ id: ChatsFilterId; label: string }>;
    selectedIds: ChatsFilterId[];
    onClose: () => void;
    onChangeSelection: (nextSelectedIds: string[]) => void;
  };
  searchModal: {
    visible: boolean;
    title: string;
    closeLabel: string;
    submitLabel: string;
    items: SearchItem[];
    searchValue: string;
    onSearchChange: (query: string) => void;
    onClose: () => void;
    onSubmitSelection: (payload: SearchSubmitPayload) => void;
    loading: boolean;
    errorText: string | null;
  };
  isInitialLoading: boolean;
};

export function useChatsController({ navigation, copy, screenBg }: UseChatsControllerParams): UseChatsControllerResult {
  const { isSignedIn } = useAuth();
  const qc = useQueryClient();
  const unreadQuery = useNotificationUnreadCountQuery();
  const { visible: filterVisible, show: showFilter, hide: hideFilter } = useModalVisible();
  const { visible: searchVisible, show: showSearch, hide: hideSearch } = useModalVisible();
  const [filter, setFilter] = useState<ChatsFilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const enabled = String(process.env.EXPO_PUBLIC_SATIB_CHAT_REALTIME ?? '').trim() === '1';
    const baseUrl = getSatibServerBaseUrl();
    const stop = startChatsRealtime({ enabled, serverUrl: baseUrl, queryClient: qc });
    return () => stop?.();
  }, [qc]);

  const chatsQuery = useQuery({
    queryKey: ['chats', 'list', { filter, search: searchQuery }],
    queryFn: () => chatsApi.getChats({ filter, search: searchQuery }),
    retry: false,
    staleTime: 10_000,
  });

  const companionIds = useMemo(() => (chatsQuery.data ?? []).map((c) => c.companionId), [chatsQuery.data]);

  const titleByCompanionId = useChatCompanionTitles(companionIds, copy.titleLabels);

  const chatItems = useMemo(
    () =>
      (chatsQuery.data ?? []).map((dto) =>
        mapChatToVm(dto, titleByCompanionId[dto.companionId] ?? copy.vmLabels.fallbackChat, copy.vmLabels)
      ),
    [chatsQuery.data, titleByCompanionId, copy.vmLabels]
  );

  const onPressBack = useCallback(() => {
    navigateToHomeFeedFromChatStack(navigation);
  }, [navigation]);

  const onPressNotifications = useCallback(() => {
    navigateToNotificationsFromChatStack(navigation, { isSignedIn });
  }, [isSignedIn, navigation]);

  const onPressSupport = useCallback(() => {
    navigation.navigate(APP_ROUTER.Help);
  }, [navigation]);

  const onPressChat = useCallback(
    (item: ChatItemModel) => {
      return navigation.navigate(APP_ROUTER.ChatDialog, {
        chatId: item.id,
        title: item.dialogHeaderTitle,
        blockedByMe: item.blockedByMe,
        ...(item.listingId ? { listingId: item.listingId } : {}),
      });
    },
    [navigation]
  );

  const filterLabel = useMemo(() => {
    if (filter === 'archived') return copy.filter.archived;
    if (filter === 'unread') return copy.filter.unread;
    if (filter === 'important') return copy.filter.important;
    return copy.filter.all;
  }, [copy.filter, filter]);

  const filterItems = useMemo(
    (): Array<{ id: ChatsFilterId; label: string }> => [
      { id: 'all', label: copy.filter.all },
      { id: 'unread', label: copy.filter.unread },
      { id: 'important', label: copy.filter.important },
      { id: 'archived', label: copy.filter.archived },
    ],
    [copy.filter.all, copy.filter.archived, copy.filter.important, copy.filter.unread]
  );

  const onFilterSelect = useCallback((ids: string[]) => {
    const next = ids[0];
    if (next && isChatsFilterId(next)) {
      setFilter(next);
    }
  }, []);

  const searchItems = useMemo((): SearchItem[] => {
    return chatItems.map((x) => ({
      id: x.id,
      label: x.title,
      subtitle: x.previewText || x.productText,
      keywords: [x.productText, x.previewText].map((s) => s.trim()).filter(Boolean),
    }));
  }, [chatItems]);

  const onSubmitSearchSelection = useCallback(
    (payload: SearchSubmitPayload) => {
      const id = payload.selectedIds[0];
      if (id === '__clear__') {
        setSearchQuery('');
        return;
      }
      if (!id) return;
      const chat = (chatsQuery.data ?? []).find((x) => x.chatId === id);
      const rowTitle = chat ? titleByCompanionId[chat.companionId] ?? copy.vmLabels.fallbackChat : copy.vmLabels.fallbackChat;
      const adHeadline = chat ? (chat.ad?.title ?? '').trim() : '';
      const title = adHeadline || rowTitle;
      const listingRaw = chat?.ad?.id != null ? String(chat.ad.id).trim() : '';
      const listingId = listingRaw.length > 0 ? listingRaw : undefined;
      navigation.navigate(APP_ROUTER.ChatDialog, {
        chatId: id,
        title,
        blockedByMe: chat?.blockedByMe,
        ...(listingId ? { listingId } : {}),
      });
    },
    [chatsQuery.data, navigation, titleByCompanionId, copy.vmLabels.fallbackChat]
  );

  const viewProps = useMemo<ChatsViewProps>(
    () => ({
      screenBg,
      title: copy.title,
      filterLabel,
      supportTitle: copy.supportTitle,
      supportSubtitle: copy.supportSubtitle,
      emptyState: copy.emptyState,
      chats: chatItems,
      onPressBack,
      onPressChat,
      onPressFilter: showFilter,
      onPressSearch: showSearch,
      onPressSupport,
      notificationUnreadCount: unreadQuery.data?.count ?? 0,
      notificationsAccessibilityLabel: copy.notificationsAccessibilityLabel,
      onPressNotifications,
    }),
    [
      screenBg,
      copy.title,
      copy.supportTitle,
      copy.supportSubtitle,
      copy.emptyState,
      copy.notificationsAccessibilityLabel,
      filterLabel,
      chatItems,
      onPressBack,
      onPressChat,
      showFilter,
      showSearch,
      onPressSupport,
      unreadQuery.data?.count,
      onPressNotifications,
    ]
  );

  const searchModalItems = useMemo(
    () => (searchQuery.trim().length ? [{ id: '__clear__', label: copy.search.clear }, ...searchItems] : searchItems),
    [copy.search.clear, searchItems, searchQuery]
  );

  return {
    viewProps,
    filterModal: {
      visible: filterVisible,
      title: copy.filter.modalTitle,
      closeLabel: copy.filter.closeLabel,
      items: filterItems,
      selectedIds: [filter],
      onClose: hideFilter,
      onChangeSelection: onFilterSelect,
    },
    searchModal: {
      visible: searchVisible,
      title: copy.search.modalTitle,
      closeLabel: copy.search.closeLabel,
      submitLabel: copy.search.submitLabel,
      items: searchModalItems,
      searchValue: searchQuery,
      onSearchChange: setSearchQuery,
      onClose: hideSearch,
      onSubmitSelection: onSubmitSearchSelection,
      loading: Boolean(chatsQuery.isFetching && !chatsQuery.isError),
      errorText: chatsQuery.isError ? copy.search.errorLoadChats : null,
    },
    isInitialLoading: chatsQuery.isLoading,
  };
}

