import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useMemo } from 'react';

import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

type UseHomeHeaderActionsParams = {
  unreadCount: number;
  onPressNotifications: () => void;
};

export function useHomeHeaderActions({
  unreadCount,
  onPressNotifications,
}: UseHomeHeaderActionsParams): AppHeaderAction[] {
  const { i18n } = useLingui();

  return useMemo(
    (): AppHeaderAction[] => [
      {
        key: 'notifications',
        testID: 'home-subcategories-notifications-button',
        accessibilityLabel: i18n._(t`Уведомления`),
        icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
        onPress: onPressNotifications,
        badge: unreadCount > 0 ? 'dot' : undefined,
      },
    ],
    [i18n, onPressNotifications, unreadCount]
  );
}
