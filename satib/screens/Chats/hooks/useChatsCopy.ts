import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { ChatListTitleLabels } from '../chatListTitleResolve';
import type { ChatListVmLabels } from '../domain/chatListVmMapper';

export type ChatsCopy = {
  title: string;
  notificationsAccessibilityLabel: string;
  supportTitle: string;
  supportSubtitle: string;
  emptyState: {
    title: string;
    subtitle: string;
  };
  filter: {
    modalTitle: string;
    closeLabel: string;
    all: string;
    unread: string;
    important: string;
    archived: string;
  };
  search: {
    modalTitle: string;
    closeLabel: string;
    submitLabel: string;
    clear: string;
    errorLoadChats: string;
  };
  titleLabels: ChatListTitleLabels;
  vmLabels: ChatListVmLabels;
};

export function useChatsCopy(): ChatsCopy {
  const { i18n } = useLingui();

  return {
    title: i18n._(t`Мои сообщения`),
    notificationsAccessibilityLabel: i18n._(t`Уведомления`),
    supportTitle: i18n._(t`Чат-поддержка`),
    supportSubtitle: i18n._(t`Мы готовы Вам помочь 24/7`),
    emptyState: {
      title: i18n._(t`Сообщений пока нет`),
      subtitle: i18n._(t`Отправьте сообщение — и оно появится здесь`),
    },
    filter: {
      modalTitle: i18n._(t`Фильтр чатов`),
      closeLabel: i18n._(t`Закрыть`),
      all: i18n._(t`Все сообщения`),
      unread: i18n._(t`Непрочитанные`),
      important: i18n._(t`Важные`),
      archived: i18n._(t`Архив`),
    },
    search: {
      modalTitle: i18n._(t`Поиск по чатам`),
      closeLabel: i18n._(t`Закрыть`),
      submitLabel: i18n._(t`Открыть`),
      clear: i18n._(t`Очистить поиск`),
      errorLoadChats: i18n._(t`Не удалось загрузить чаты`),
    },
    titleLabels: {
      fallbackUser: i18n._(t`Пользователь`),
      fallbackChat: i18n._(t`Чат`),
    },
    vmLabels: {
      fallbackChat: i18n._(t`Чат`),
      fallbackAdTitle: i18n._(t`Объявление недоступно`),
    },
  };
}

