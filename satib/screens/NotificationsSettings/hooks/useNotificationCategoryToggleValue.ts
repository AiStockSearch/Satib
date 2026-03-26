import { useCallback, useEffect, useState } from 'react';

import { getNotificationCategoryToggleValue } from '../utils/notificationCategoryToggleRead';
import { uiEventBus } from '@/core/events/uiEventBus';

/**
 * Read-only хук: возвращает текущее persisted значение.
 * Live-обновления между экранами не гарантирует (можно добавить позже через EventBus).
 */
export function useNotificationCategoryToggleValue(id: string) {
  const [value, setValue] = useState(() => getNotificationCategoryToggleValue(id));

  const refresh = useCallback(() => {
    setValue(getNotificationCategoryToggleValue(id));
  }, [id]);

  useEffect(() => {
    return uiEventBus.on('notifications:settings:category_toggles_changed', () => {
      setValue(getNotificationCategoryToggleValue(id));
    });
  }, [id]);

  return { value, refresh };
}

