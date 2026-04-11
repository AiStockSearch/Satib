import { useMemo } from 'react';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { NotificationsScreenCopy } from '../Notifications.types';

export function useNotificationsScreenCopy(): NotificationsScreenCopy {
  const { i18n } = useLingui();

  return useMemo(
    () => ({
      headerTitle: i18n._(t`Уведомления`),
      emptyTitle: i18n._(t`Уведомления пусты`),
      emptySubtitle: i18n._(t`Уведомления появятся здесь после их прочтения`),
      initialLoadingTitle: i18n._(t`Загрузка...`),
      initialLoadingSubtitle: i18n._(t`Не надо печалиться, мы уже работаем над этим делом и готовим списки для отображения`),
      readAllLabel: i18n._(t`Прочитать всё`),
      hideLabel: i18n._(t`Скрыть`),
      closeLabel: i18n._(t`Закрыть`),
      goActionLabel: i18n._(t`Перейти`),
      feedErrorTitle: i18n._(t`Не удалось загрузить уведомления`),
      feedErrorSubtitle: i18n._(t`Проверьте подключение к интернету и попробуйте снова.`),
      fallbackNotificationTitle: i18n._(t`Уведомление`),
      timeAgoMinutes: (minutes: number) =>
        i18n._(t({ id: 'notifications.timeAgoMinutes', message: '{minutes} мин назад' }), { minutes }),
      timeAgoHours: (hours: number) =>
        i18n._(t({ id: 'notifications.timeAgoHours', message: '{hours} ч назад' }), { hours }),
      sectionLabels: {
        today: i18n._(t`Сегодня`),
        yesterday: i18n._(t`Вчера`),
        earlier: i18n._(t`Ранее`),
      },
    }),
    [i18n, i18n.locale]
  );
}
