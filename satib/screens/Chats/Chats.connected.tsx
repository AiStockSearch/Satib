import React, { memo, useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { useTheme } from '@shopify/restyle';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import type { AppRestyleTheme } from '@/theme';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList, ChatStackParamList } from '@/navigation/types';
import { navigateToHomeFeed } from '@/navigation/navigateToHomeFeed';
import { navigateToNotifications } from '@/navigation/navigateToNotifications';
import { useNotificationUnreadCountQuery } from '@/api/notification';
import { chatsApi, type ChatListItemDto } from '@/api/chats';
import { getSatibServerBaseUrl } from '@/api/config';
import { startChatsRealtime } from '@/api/chats/chatsRealtime';
import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import type { SearchSubmitPayload } from '@/components/Modal/SearchableListModal';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { ChatsView } from './Chats.screen';
import type { ChatItemModel, ChatsViewProps } from './Chats.types';
import { useChatCompanionTitles } from './hooks/useChatCompanionTitles';

function formatTimeHHmm(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function mapChatToVm(dto: ChatListItemDto, rowTitle: string, fallbackAdTitle: string): ChatItemModel {
  const letterSource = rowTitle.trim() || '?';
  const adTitle = dto.ad?.title ?? fallbackAdTitle;
  const priceText =
    dto.ad?.price?.value != null && dto.ad?.price?.currency ? `${dto.ad.price.value} ${dto.ad.price.currency}` : '';
  const productText = priceText ? `${adTitle} · ${priceText}` : adTitle;
  const adHeadline = (dto.ad?.title ?? '').trim();
  const dialogHeaderTitle = adHeadline || rowTitle.trim() || letterSource;
  const listingRaw = dto.ad?.id != null ? String(dto.ad.id).trim() : '';
  const listingId = listingRaw.length > 0 ? listingRaw : undefined;
  const thumbRaw = dto.ad?.imageUrl != null ? String(dto.ad.imageUrl).trim() : '';
  const productThumbUri = thumbRaw.length > 0 ? thumbRaw : undefined;

  return {
    id: dto.chatId,
    avatarLetter: letterSource.slice(0, 1).toUpperCase(),
    avatarVariant: 'default',
    title: rowTitle,
    dialogHeaderTitle,
    listingId,
    productThumbUri,
    productText,
    previewText: dto.lastMessagePreview ?? '',
    timeText: formatTimeHHmm(dto.lastMessageAt ?? dto.lastActivityAt),
    unreadCount: dto.isUnread ? 1 : 0,
    isPinned: Boolean(dto.pinnedAt),
    isRead: !dto.isUnread,
    hasProductThumb: Boolean(dto.ad?.id),
  };
}

export const ChatsScreen = memo(function ChatsScreen() {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<ChatStackParamList>>();
  const qc = useQueryClient();
  const unreadQuery = useNotificationUnreadCountQuery();
  const { visible: filterVisible, show: showFilter, hide: hideFilter } = useModalVisible();
  const { visible: searchVisible, show: showSearch, hide: hideSearch } = useModalVisible();

  const [filter, setFilter] = useState<'all' | 'archived' | 'unread' | 'important'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Optional realtime (Socket.io): enables fast invalidation, HTTP remains source of truth.
  React.useEffect(() => {
    const enabled = String(process.env.EXPO_PUBLIC_SATIB_CHAT_REALTIME ?? '').trim() === '1';
    const baseUrl = getSatibServerBaseUrl();
    const stop = startChatsRealtime({ enabled, serverUrl: baseUrl, queryClient: qc });
    return () => stop?.();
  }, [qc]);

  const chatsQuery = useQuery({
    queryKey: ['chats', 'list', { filter, search: searchQuery }],
    queryFn: () => chatsApi.getChats({ filter, search: searchQuery }),
    retry: 1,
    staleTime: 10_000,
  });

  const companionIds = useMemo(() => (chatsQuery.data ?? []).map((c) => c.companionId), [chatsQuery.data]);

  const titleLabels = useMemo(
    () => ({
      fallbackUser: i18n._(t`Пользователь`),
      fallbackChat: i18n._(t`Чат`),
      fallbackAdTitle: i18n._(t`Объявление недоступно`),
    }),
    [i18n]
  );

  const titleByCompanionId = useChatCompanionTitles(companionIds, titleLabels);

  const chatItems = useMemo(
    () =>
      (chatsQuery.data ?? []).map((dto) =>
        mapChatToVm(
          dto,
          titleByCompanionId[dto.companionId] ?? titleLabels.fallbackChat,
          titleLabels.fallbackAdTitle
        )
      ),
    [chatsQuery.data, titleByCompanionId, titleLabels.fallbackAdTitle, titleLabels.fallbackChat]
  );

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    const parent = navigation.getParent<NativeStackNavigationProp<AppStackParamList>>();
    if (parent) navigateToHomeFeed(parent.navigate);
  }, [navigation]);

  const onPressNotifications = useCallback(() => {
    const parent = navigation.getParent<NativeStackNavigationProp<AppStackParamList>>();
    if (parent) navigateToNotifications(parent.navigate);
  }, [navigation]);

  const onPressChat = useCallback(
    (item: ChatItemModel) => {
      return navigation.navigate(APP_ROUTER.ChatDialog, {
        chatId: item.id,
        title: item.dialogHeaderTitle,
        ...(item.listingId ? { listingId: item.listingId } : {}),
      });
    },
    [navigation]
  );

  const filterLabel = useMemo(() => {
    if (filter === 'archived') return i18n._(t`Архив`);
    if (filter === 'unread') return i18n._(t`Непрочитанные`);
    if (filter === 'important') return i18n._(t`Важные`);
    return i18n._(t`Все сообщения`);
  }, [filter, i18n]);

  const filterItems = useMemo(
    () => [
      { id: 'all', label: i18n._(t`Все сообщения`) },
      { id: 'unread', label: i18n._(t`Непрочитанные`) },
      { id: 'important', label: i18n._(t`Важные`) },
      { id: 'archived', label: i18n._(t`Архив`) },
    ],
    [i18n]
  );

  const onFilterSelect = useCallback(
    (ids: string[]) => {
      const next = ids[0];
      if (next === 'all' || next === 'archived' || next === 'unread' || next === 'important') {
        setFilter(next);
      }
    },
    []
  );

  const searchItems = useMemo(() => {
    return chatItems.map((x) => ({
      id: x.id,
      label: x.title,
      subtitle: x.previewText || x.productText,
      keywords: [x.productText, x.previewText]
        .map((s) => s.trim())
        .filter(Boolean),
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
      const rowTitle = chat
        ? titleByCompanionId[chat.companionId] ?? titleLabels.fallbackChat
        : titleLabels.fallbackChat;
      const adHeadline = chat ? (chat.ad?.title ?? '').trim() : '';
      const title = adHeadline || rowTitle;
      const listingRaw = chat?.ad?.id != null ? String(chat.ad.id).trim() : '';
      const listingId = listingRaw.length > 0 ? listingRaw : undefined;
      navigation.navigate(APP_ROUTER.ChatDialog, {
        chatId: id,
        title,
        ...(listingId ? { listingId } : {}),
      });
    },
    [chatsQuery.data, navigation, titleByCompanionId, titleLabels.fallbackChat]
  );

  const viewProps = useMemo<ChatsViewProps>(
    () => ({
      screenBg: theme.colors.chatListScreenCanvas,
      title: i18n._(t`Мои сообщения`),
      filterLabel,
      supportTitle: i18n._(t`Чат-поддержка`),
      supportSubtitle: i18n._(t`Мы готовы Вам помочь 24/7`),
      chats: chatItems,
      onPressBack,
      onPressChat,
      onPressFilter: showFilter,
      onPressSearch: showSearch,
      notificationUnreadCount: unreadQuery.data?.count ?? 0,
      notificationsAccessibilityLabel: i18n._(t`Уведомления`),
      onPressNotifications,
    }),
    [
      chatItems,
      filterLabel,
      i18n,
      onPressBack,
      onPressChat,
      onPressNotifications,
      showFilter,
      showSearch,
      theme.colors.chatListScreenCanvas,
      unreadQuery.data?.count,
    ]
  );

  return (
    <>
      <ChatsView {...viewProps} />
      <SearchableListModal
        visible={filterVisible}
        title={i18n._(t`Фильтр чатов`)}
        closeLabel={i18n._(t`Закрыть`)}
        searchEnabled={false}
        mode='single'
        items={filterItems}
        selectedIds={[filter]}
        onClose={hideFilter}
        onChangeSelection={onFilterSelect}
      />
      <SearchableListModal
        visible={searchVisible}
        title={i18n._(t`Поиск по чатам`)}
        closeLabel={i18n._(t`Закрыть`)}
        submitLabel={i18n._(t`Открыть`)}
        searchEnabled
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        mode='single'
        items={searchQuery.trim().length ? [{ id: '__clear__', label: i18n._(t`Очистить поиск`) }, ...searchItems] : searchItems}
        selectedIds={[]}
        onClose={hideSearch}
        onSubmitSelection={onSubmitSearchSelection}
        loading={Boolean(chatsQuery.isFetching && !chatsQuery.isError)}
        errorText={chatsQuery.isError ? i18n._(t`Не удалось загрузить чаты`) : null}
        hasMore={false}
      />
    </>
  );
});

