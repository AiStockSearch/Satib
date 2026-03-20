import React, { memo, useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

import { useColorScheme } from '@/components/useColorScheme';
import type { AppStackParamList } from '@/navigation/types';

import { ChatDialogView } from './ChatDialog.screen';
import type { ChatDialogMessageModel, ChatDialogViewProps } from './ChatDialog.types';

type AppNavigation = NativeStackNavigationProp<AppStackParamList>;
type ChatDialogRoute = RouteProp<AppStackParamList, 'ChatDialog'>;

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

export const ChatDialogScreen = memo(function ChatDialogScreen() {
  const navigation = useNavigation<AppNavigation>();
  const route = useRoute<ChatDialogRoute>();
  const scheme = useColorScheme();

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Chats');
  }, [navigation]);

  const viewProps = useMemo<ChatDialogViewProps>(
    () => ({
      screenBg: scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#DCEAF5',
      title: route.params?.title ?? 'Чат',
      messages: messagesMock,
      onPressBack,
    }),
    [onPressBack, route.params?.title, scheme]
  );

  return <ChatDialogView {...viewProps} />;
});

