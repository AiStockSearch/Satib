import type { NotificationToggleItemModel } from '@/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem';

import type { NotificationCategoryToggleMap } from './notificationsSettingsStorage';

export function buildMapFromItems(items: NotificationToggleItemModel[]): NotificationCategoryToggleMap {
  return items.reduce<NotificationCategoryToggleMap>((acc, item) => {
    acc[item.id] = Boolean(item.enabled);
    return acc;
  }, {});
}

export function mergeInitialItemsWithStoredMap(
  initialItems: NotificationToggleItemModel[],
  storedMap: NotificationCategoryToggleMap | null
): NotificationToggleItemModel[] {
  if (!storedMap) return initialItems;

  return initialItems.map((item) => ({
    ...item,
    enabled: typeof storedMap[item.id] === 'boolean' ? storedMap[item.id] : item.enabled,
  }));
}

