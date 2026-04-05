/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import { ChatDialogMessageRow } from './ChatDialogMessageRow';

function MineRow() {
  const theme = useTheme<AppRestyleTheme>();
  return (
    <View style={{ padding: 8 }}>
      <ChatDialogMessageRow
        item={{
          id: 'm1',
          text: 'Привет, интересует объявление',
          timeText: '12:40',
          isMine: true,
        }}
        searchQuery='объяв'
        receiptTint={theme.colors.chatDialogMetaTime}
      />
    </View>
  );
}

function OtherRow() {
  const theme = useTheme<AppRestyleTheme>();
  return (
    <View style={{ padding: 8 }}>
      <ChatDialogMessageRow
        item={{
          id: 'm2',
          text: 'Здравствуйте, да, в наличии',
          timeText: '12:41',
          isMine: false,
        }}
        searchQuery=''
        receiptTint={theme.colors.chatDialogMetaTime}
      />
    </View>
  );
}

export default {
  MineWithHighlight: () => <MineRow />,
  Other: () => <OtherRow />,
};
