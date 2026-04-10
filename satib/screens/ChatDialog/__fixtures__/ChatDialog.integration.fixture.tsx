import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { ChatDialogView } from '../ChatDialog.screen';
import type { ChatDialogMessageModel, ChatDialogViewProps } from '../ChatDialog.types';

const copy: ChatDialogViewProps['copy'] = {
  menuA11yLabel: 'Меню',
  loadMore: 'Загрузить ещё',
  loadMoreLoading: 'Загрузка...',
  dayChipToday: 'Сегодня',
  messagePlaceholder: 'Написать сообщение...',
};

const mixedMessages: ChatDialogMessageModel[] = [
  { id: '1', text: 'Здравствуйте! А какая модель колонки?', timeText: '18:12', isMine: false },
  { id: '2', text: 'Добрый день!', timeText: '18:16', isMine: true },
  {
    id: '3',
    text: 'JBL PartyBox 310, обладают мощным звуком и хорошей функциональностью.',
    timeText: '18:16',
    isMine: true,
  },
];

function makeMessages(count: number): ChatDialogMessageModel[] {
  return Array.from({ length: Math.max(0, count) }, (_, i) => {
    const idx = i + 1;
    const isMine = idx % 2 === 0;
    return {
      id: `m-${idx}`,
      text: isMine
        ? `Моё сообщение №${idx}. Очень длинный текст для проверки переноса и ширины пузыря сообщения в чате.`
        : `Сообщение собеседника №${idx}. Текст для проверки переноса, отступов и скролла.`,
      timeText: `18:${String(10 + (idx % 50)).padStart(2, '0')}`,
      isMine,
    };
  });
}

function buildProps(overrides: Partial<ChatDialogViewProps> = {}): ChatDialogViewProps {
  return {
    screenBg: appRestyleThemeLight.colors.chatDialogScreenCanvas,
    title: 'Чат с продавцом',
    copy,
    messages: mixedMessages,
    draftMessage: '',
    onPressBack: () => undefined,
    onPressMenu: () => undefined,
    onChangeDraftMessage: () => undefined,
    onPressSend: () => undefined,
    ...overrides,
  };
}

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>{children}</LinguiProvider>
    </SafeAreaProvider>
  );
}

export default {
  Default: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <ChatDialogView {...buildProps()} />
      </View>
    </WithProviders>
  ),
  LongTitle: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <ChatDialogView
          {...buildProps({
            title: 'Очень длинный заголовок чата для проверки переноса и обрезки в шапке',
          })}
        />
      </View>
    </WithProviders>
  ),
  MineOnly: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <ChatDialogView
          {...buildProps({
            messages: [
              { id: 'a', text: 'Отправлено мной', timeText: '12:00', isMine: true },
              { id: 'b', text: 'Ещё сообщение', timeText: '12:01', isMine: true },
            ],
          })}
        />
      </View>
    </WithProviders>
  ),

  EmptyMessages: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <ChatDialogView {...buildProps({ messages: [], canLoadMore: false })} />
      </View>
    </WithProviders>
  ),

  DraftFilled: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <ChatDialogView
          {...buildProps({
            draftMessage: 'Текст в поле ввода… проверяем placeholder/кнопку отправки/перенос.',
          })}
        />
      </View>
    </WithProviders>
  ),

  LongMessages_ManyItems: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <ChatDialogView
          {...buildProps({
            messages: makeMessages(40),
            tailMessageId: 'm-40',
          })}
        />
      </View>
    </WithProviders>
  ),

  LoadingMore: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <ChatDialogView
          {...buildProps({
            canLoadMore: true,
            isLoadingMore: true,
            onLoadMore: () => undefined,
          })}
        />
      </View>
    </WithProviders>
  ),
};

