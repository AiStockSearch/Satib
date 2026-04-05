/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ChatListRowMetaRight } from './ChatListRowMetaRight';

export default {
  UnreadAndPinned: () => (
    <ChatListRowMetaRight unreadCount={3} isPinned testID='chat-list-meta-cosmos' />
  ),
  UnreadOnly: () => <ChatListRowMetaRight unreadCount={12} testID='chat-list-meta-cosmos' />,
  PinnedOnly: () => <ChatListRowMetaRight isPinned testID='chat-list-meta-cosmos' />,
  Empty: () => <ChatListRowMetaRight testID='chat-list-meta-cosmos' />,
};
