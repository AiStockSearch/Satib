/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import { ChatSupportCard } from '../ChatSupportCard';

const sheet = StyleSheet.create({
  chatsListPad: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  narrow: {
    maxWidth: 280,
    alignSelf: 'flex-start',
  },
});

/** Фон как у ленты «Мои сообщения» — удобно смотреть градиент карточки в Cosmos. */
function ChatsListCanvas({ children }: { children: React.ReactNode }) {
  const theme = useTheme<AppRestyleTheme>();
  return <View style={[sheet.chatsListPad, { backgroundColor: theme.colors.backgroundRegular }]}>{children}</View>;
}

export default {
  Default: () => <ChatSupportCard title='Служба поддержки' subtitle='Мы готовы Вам помочь 24/7' onPress={() => {}} />,
  OnChatsListRow: () => (
    <ChatsListCanvas>
      <ChatSupportCard title='Служба поддержки' subtitle='Мы готовы Вам помочь 24/7' onPress={() => {}} />
    </ChatsListCanvas>
  ),
  LongCopy: () => (
    <ChatSupportCard
      title='Очень длинный заголовок службы поддержки для проверки переносов'
      subtitle='Подзаголовок тоже может быть длинным — в Cosmos видно градиент, отступы и текст при узкой ширине.'
      onPress={() => {}}
    />
  ),
  Narrow: () => (
    <View style={sheet.narrow}>
      <ChatSupportCard title='Поддержка' subtitle='24/7' onPress={() => {}} />
    </View>
  ),
};

