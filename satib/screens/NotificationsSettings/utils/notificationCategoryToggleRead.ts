import { NOTIFICATIONS_SETTINGS_INITIAL_ITEMS } from '../NotificationsSettings.constants';
import { notificationsSettingsStorage } from './notificationsSettingsStorage';
import { buildMapFromItems } from './notificationsSettingsToggleHelpers';

/** Sync getter: можно вызывать на любой странице. */
export function getNotificationCategoryToggleMap(): Record<string, boolean> {
  const defaults = buildMapFromItems(NOTIFICATIONS_SETTINGS_INITIAL_ITEMS);
  const stored = notificationsSettingsStorage.loadToggles();
  return stored ? { ...defaults, ...stored } : defaults;
}

/** Sync getter: true/false для конкретного id. */
export function getNotificationCategoryToggleValue(id: string): boolean {
  const map = getNotificationCategoryToggleMap();
  return Boolean(map[id]);
}

