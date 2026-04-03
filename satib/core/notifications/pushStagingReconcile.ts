import type { NotificationFeedResponseDto } from '@/api/notification/notification.types';

import type { PushStagingItem } from './pushNotificationStaging';

/** Собирает id из всех уже загруженных страниц infinite feed. */
export function collectNotificationIdsFromFeedPages(pages: NotificationFeedResponseDto[] | undefined): Set<string> {
  const set = new Set<string>();
  if (!pages) return set;
  for (const p of pages) {
    for (const it of p.items ?? []) {
      if (typeof it?.id === 'string' && it.id.length > 0) set.add(it.id);
    }
  }
  return set;
}

/**
 * TC-E1 / E1: если больше нет страниц feed, убираем из staging id, которых нет в загруженных страницах
 * (на сервере уже нет записи). Пока `hasNextPage === true` — не отбрасываем «не найденные» id
 * (могут быть на следующей странице).
 */
export function filterStagingItemsAgainstLoadedFeed(
  items: PushStagingItem[],
  feedIds: Set<string>,
  hasNextPage: boolean
): PushStagingItem[] {
  if (hasNextPage) return items;
  return items.filter((x) => feedIds.has(x.id));
}
