import { useCallback, useEffect, useRef, useState } from 'react';

import type { ILogger } from '@/core/logger/Logger';
import type { NotificationToggleItemModel } from '@/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem';

import type { NotificationCategoryToggleMap } from '../utils/notificationsSettingsStorage';
import { buildMapFromItems, mergeInitialItemsWithStoredMap } from '../utils/notificationsSettingsToggleHelpers';

export type NotificationsSettingsStoragePort = {
  loadToggles: () => NotificationCategoryToggleMap | null;
  saveToggles: (map: NotificationCategoryToggleMap) => void;
};

export type UseNotificationsSettingsTogglesDeps = {
  initialItems: NotificationToggleItemModel[];
  storage: NotificationsSettingsStoragePort;
  debounceMs?: number;
  logger?: Pick<ILogger, 'debug' | 'warn' | 'error'>;
  onError?: (error: unknown) => void;
};

export function useNotificationsSettingsToggles(deps: UseNotificationsSettingsTogglesDeps) {
  const { initialItems, storage, logger, onError } = deps;
  const debounceMs = deps.debounceMs ?? 300;

  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingMapRef = useRef<NotificationCategoryToggleMap | null>(null);

  const flushPendingSave = useCallback(() => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }

    if (!pendingMapRef.current) return;

    try {
      storage.saveToggles(pendingMapRef.current);
      pendingMapRef.current = null;
    } catch (error) {
      logger?.error('notifications_settings.toggle.save.error', {});
      onError?.(error);
    }
  }, [logger, onError, storage]);

  useEffect(() => () => flushPendingSave(), [flushPendingSave]);

  const scheduleSave = useCallback(
    (nextMap: NotificationCategoryToggleMap) => {
      pendingMapRef.current = nextMap;
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => flushPendingSave(), debounceMs);
    },
    [debounceMs, flushPendingSave]
  );

  const [items, setItems] = useState<NotificationToggleItemModel[]>(() =>
    mergeInitialItemsWithStoredMap(initialItems, storage.loadToggles())
  );

  const onToggle = useCallback(
    (id: string) => {
      try {
        setItems((prev) => {
          const next = prev.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item));
          const nextEnabled = next.find((x) => x.id === id)?.enabled;
          logger?.debug('notifications_settings.toggle', { id, nextEnabled });
          scheduleSave(buildMapFromItems(next));
          return next;
        });
      } catch (error) {
        logger?.warn('notifications_settings.toggle.error', { id });
        onError?.(error);
      }
    },
    [logger, onError, scheduleSave]
  );

  return {
    items,
    onToggle,
    flushPendingSave,
  };
}

