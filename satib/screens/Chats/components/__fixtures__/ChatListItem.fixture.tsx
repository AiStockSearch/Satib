/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ChatListItem } from '../ChatListItem';

const baseItem = {
  id: 'chat-cosmos-1',
  avatarLetter: 'П',
  title: 'Продавец',
  dialogHeaderTitle: 'Продавец',
  productText: 'MacBook Pro 14"',
  previewText: 'Добрый день! Товар в наличии.',
  timeText: '09:41',
  unreadCount: 2,
  isPinned: true,
};

export default {
  WithLetterUnread: () => <ChatListItem item={baseItem} onPress={() => undefined} />,
  WithProductThumb: () => (
    <ChatListItem
      item={{
        ...baseItem,
        id: 'chat-cosmos-thumb',
        productThumbUri: 'https://picsum.photos/seed/chat-product/80/80',
        avatarLetter: undefined,
      }}
      onPress={() => undefined}
    />
  ),
  PersonVariant: () => (
    <ChatListItem
      item={{
        ...baseItem,
        id: 'chat-cosmos-2',
        avatarVariant: 'person' as const,
        avatarLetter: undefined,
        unreadCount: 0,
        isPinned: false,
      }}
      onPress={() => undefined}
    />
  ),
};

