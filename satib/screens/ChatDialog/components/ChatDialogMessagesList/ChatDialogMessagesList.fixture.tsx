/* eslint-disable lingui/no-unlocalized-strings */
import React, { useRef } from 'react';
import { FlatList } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import type { ChatDialogMessageModel } from '../../ChatDialog.types';
import { ChatDialogMessagesList } from './ChatDialogMessagesList';

const copy = {
  loadMore: 'Загрузить ещё',
  loadMoreLoading: 'Загрузка...',
  dayChipToday: 'Сегодня',
};

const SAMPLE: ChatDialogMessageModel[] = [
  { id: 'm1', text: 'Здравствуйте, актуально?', timeText: '10:00', isMine: false },
  { id: 'm2', text: 'Да, можно забрать сегодня.', timeText: '10:02', isMine: true },
];

function Default() {
  const ref = useRef<FlatList<ChatDialogMessageModel>>(null);
  const theme = useTheme<AppRestyleTheme>();
  return (
    <ChatDialogMessagesList
      ref={ref}
      messages={SAMPLE}
      copy={copy}
      receiptTint={theme.colors.chatReadReceiptTint}
    />
  );
}

function WithLoadMore() {
  const ref = useRef<FlatList<ChatDialogMessageModel>>(null);
  const theme = useTheme<AppRestyleTheme>();
  return (
    <ChatDialogMessagesList
      ref={ref}
      messages={SAMPLE}
      copy={copy}
      receiptTint={theme.colors.chatReadReceiptTint}
      canLoadMore
      isLoadingMore={false}
      onLoadMore={() => undefined}
    />
  );
}

export default {
  Default,
  WithLoadMore,
};
