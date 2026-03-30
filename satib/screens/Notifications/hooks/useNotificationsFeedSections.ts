import { useMemo } from 'react';

import type { NotificationDto } from '@/api/notification';
import type { AppRestyleTheme } from '@/theme';

import type { NotificationsSectionModel } from '../Notifications.types';
import { buildNotificationSections } from '../utils/notificationFeedVm';

type Params = {
  pages: Array<{ items?: NotificationDto[] | null } | null> | undefined;
  colors: AppRestyleTheme['colors'];
  labels: { today: string; yesterday: string; earlier: string };
  now?: Date;
};

export function useNotificationsFeedSections({ pages, colors, labels, now }: Params): NotificationsSectionModel[] {
  const allItems = useMemo(() => (pages ?? []).flatMap((p) => p?.items ?? []), [pages]);

  return useMemo(
    () =>
      buildNotificationSections({
        items: allItems,
        colors,
        labels,
        now,
      }),
    [allItems, colors, labels, now]
  );
}

