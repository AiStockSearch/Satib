import React, { memo, useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList, ChatStackParamList } from '@/navigation/types';

import { ChatsView } from './Chats.screen';
import type { ChatItemModel, ChatsViewProps } from './Chats.types';

const chatsMock: ChatItemModel[] = [
  {
    id: '1',
    avatarLetter: 'A',
    avatarVariant: 'default',
    title: 'Павлюк Александр',
    productText: 'Dell Latitude 7490/FUL... · 250 000 сум',
    previewText: 'Добрый день, подскажите какая...',
    timeText: '18:30',
    unreadCount: 2,
    isPinned: true,
    hasProductThumb: true,
  },
  {
    id: '2',
    avatarLetter: 'A',
    avatarVariant: 'default',
    title: 'Павлюк Александр',
    productText: 'Dell Latitude 7490/FUL... · 250 000 сум',
    previewText: 'Добрый день, подскажите какая...',
    timeText: '18:30',
    unreadCount: 2,
    isPinned: true,
    isRead: true,
    hasProductThumb: true,
  },
  {
    id: '3',
    avatarVariant: 'female',
    title: 'Пользователь удалён',
    productText: 'Объявление недоступно',
    previewText: 'Добрый день, подскажите какая операция...',
    timeText: '18:30',
    hasProductThumb: false,
  },
  {
    id: '4',
    avatarLetter: 'A',
    avatarVariant: 'default',
    title: 'Павлюк Александр',
    productText: 'Dell Latitude 7490/FUL... · 250 000 сум',
    previewText: 'Добрый день, подскажите какая операция...',
    timeText: '18:30',
    isRead: true,
    hasProductThumb: true,
  },
];

export const ChatsScreen = memo(function ChatsScreen() {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<ChatStackParamList>>();

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    const parent = navigation.getParent<NativeStackNavigationProp<AppStackParamList>>();
    parent?.navigate(APP_ROUTER.Home, { screen: APP_ROUTER.Home });
  }, [navigation]);

  const onPressChat = useCallback(
    (item: ChatItemModel) => {
      return navigation.navigate(APP_ROUTER.ChatDialog, { chatId: item.id, title: item.title });
    },
    [navigation]
  );

  const viewProps = useMemo<ChatsViewProps>(
    () => ({
      screenBg: theme.colors.chatListScreenCanvas,
      title: i18n._(t`Мои сообщения`),
      filterLabel: i18n._(t`Все сообщения`),
      supportTitle: i18n._(t`Чат-поддержка`),
      supportSubtitle: i18n._(t`Мы готовы Вам помочь 24/7`),
      chats: chatsMock,
      onPressBack,
      onPressChat,
      onPressFilter: () => undefined,
      onPressSearch: () => undefined,
    }),
    [i18n, onPressBack, onPressChat, theme.colors.chatListScreenCanvas]
  );

  return <ChatsView {...viewProps} />;
});

