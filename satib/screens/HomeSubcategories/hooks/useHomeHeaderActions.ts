import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useMemo } from 'react';

import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

type UseHomeHeaderActionsParams = {
  unreadCount: number;
  onPressNotifications: () => void;
  onPressMenu: () => void;
};

export function useHomeHeaderActions({
  unreadCount,
  onPressNotifications,
  onPressMenu,
}: UseHomeHeaderActionsParams): AppHeaderAction[] {
  const { i18n } = useLingui();

  return useMemo(
    (): AppHeaderAction[] => [
      {
        key: 'menu',
        testID: 'home-subcategories-menu-button',
        accessibilityLabel: i18n._(t`Меню`),
        icon: { ios: 'line.3.horizontal', android: 'menu', web: 'menu' } as const,
        onPress: onPressMenu,
      },
      {
        key: 'notifications',
        testID: 'home-subcategories-notifications-button',
        accessibilityLabel: i18n._(t`Уведомления`),
        icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
        onPress: onPressNotifications,
        badge: unreadCount > 0 ? 'dot' : undefined,
      },
    ],
    [i18n, onPressMenu, onPressNotifications, unreadCount]
  );
}
