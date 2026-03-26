import { createSyncStorage } from '@/core/storage/SyncStorage';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import { uiEventBus } from '@/core/events/uiEventBus';

export type NotificationCategoryToggleMap = Record<string, boolean>;

export const NOTIFICATIONS_SETTINGS_TOGGLES_STORAGE_KEY = 'notificationsSettings.categoryToggles.v1';

const storage = createSyncStorage({ id: 'syncStorage.notificationsSettings' });
const logger = new ConsoleLogger({
  debugEnabled: Boolean((globalThis as any).__DEV__) && !process.env.JEST_WORKER_ID,
  prefix: '[notificationsSettingsStorage]',
});

export const notificationsSettingsStorage = {
  loadToggles(): NotificationCategoryToggleMap | null {
    const map = storage.getJson<NotificationCategoryToggleMap>(NOTIFICATIONS_SETTINGS_TOGGLES_STORAGE_KEY);
    logger.debug('notifications_settings.storage.load', {
      key: NOTIFICATIONS_SETTINGS_TOGGLES_STORAGE_KEY,
      hasValue: Boolean(map),
      keysCount: map ? Object.keys(map).length : 0,
    });
    return map;
  },
  saveToggles(map: NotificationCategoryToggleMap): void {
    storage.setJson(NOTIFICATIONS_SETTINGS_TOGGLES_STORAGE_KEY, map);
    logger.debug('notifications_settings.storage.save', {
      key: NOTIFICATIONS_SETTINGS_TOGGLES_STORAGE_KEY,
      keysCount: Object.keys(map).length,
    });
    uiEventBus.emit('notifications:settings:category_toggles_changed', { source: 'storage' });
  },
  clear(): void {
    storage.removeItem(NOTIFICATIONS_SETTINGS_TOGGLES_STORAGE_KEY);
    logger.debug('notifications_settings.storage.clear', { key: NOTIFICATIONS_SETTINGS_TOGGLES_STORAGE_KEY });
    uiEventBus.emit('notifications:settings:category_toggles_changed', { source: 'storage' });
  },
};

