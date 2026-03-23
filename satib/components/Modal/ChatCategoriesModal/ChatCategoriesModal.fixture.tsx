import React from 'react';

import { ChatCategoriesModal } from './ChatCategoriesModal';

export default {
  Default: () => (
    <ChatCategoriesModal
      visible
      onClose={() => {}}
      onSelect={() => {}}
      items={[
        { id: 'all', label: 'Все сообщения' },
        { id: 'unread', label: 'Непрочитанные' },
        { id: 'pinned', label: 'Закреплённые' },
        { id: 'important', label: 'Важные' },
        { id: 'archive', label: 'В архиве' },
      ]}
    />
  ),
  ShortList: () => (
    <ChatCategoriesModal
      visible
      onClose={() => {}}
      onSelect={() => {}}
      items={[
        { id: 'all', label: 'Все сообщения' },
        { id: 'unread', label: 'Непрочитанные' },
      ]}
    />
  ),
  EmptyList: () => (
    <ChatCategoriesModal
      visible
      onClose={() => {}}
      onSelect={() => {}}
      items={[]}
    />
  ),
};
