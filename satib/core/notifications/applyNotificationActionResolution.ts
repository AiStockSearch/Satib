import * as Linking from 'expo-linking';
import { CommonActions } from '@react-navigation/native';

import { rootNavigationRef } from '@/navigation/addons/navigationRef';
import { getRouteAccessPolicy } from '@/navigation/auth/accessPolicy';

import type { NotificationActionResolution } from './notificationActionUrl.types';

/**
 * Выполняет результат резолвера: внутренняя навигация через root ref или внешний `Linking`.
 */
export function applyNotificationActionResolution(
  resolution: NotificationActionResolution,
  options?: { isSignedIn?: boolean }
): void {
  if (resolution.kind === 'none') return;

  if (resolution.kind === 'linking') {
    void Linking.openURL(resolution.url).catch(() => undefined);
    return;
  }

  if (!rootNavigationRef.isReady()) return;

  const { screen, params } = resolution.payload;
  const routePolicy = getRouteAccessPolicy(String(screen));
  if (routePolicy === 'auth_route' && options?.isSignedIn === false) {
    rootNavigationRef.dispatch(CommonActions.navigate('Auth'));
    return;
  }
  rootNavigationRef.navigate('App', { screen, params } as never);
}
