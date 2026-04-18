import * as Linking from 'expo-linking';

import { rootNavigationRef } from '@/navigation/addons/navigationRef';

import type { NotificationActionResolution } from './notificationActionUrl.types';

/**
 * Выполняет результат резолвера: внутренняя навигация через root ref или внешний `Linking`.
 */
export function applyNotificationActionResolution(resolution: NotificationActionResolution): void {
  if (resolution.kind === 'none') return;

  if (resolution.kind === 'linking') {
    void Linking.openURL(resolution.url).catch(() => undefined);
    return;
  }

  if (!rootNavigationRef.isReady()) return;

  const { screen, params } = resolution.payload;
  rootNavigationRef.navigate('App', { screen, params } as never);
}
