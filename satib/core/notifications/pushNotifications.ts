import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import type { PushPlatform } from '@/api/notification';

export type PushTokenResult =
  | { ok: true; token: string; platform: PushPlatform }
  | { ok: false; reason: 'not-physical-device' | 'permission-denied' | 'unavailable' | 'error' };

export async function ensureAndroidNotificationChannel(): Promise<void> {
  if (Platform.OS !== 'android') return;

  await Notifications.setNotificationChannelAsync('default', {
    name: 'default',
    importance: Notifications.AndroidImportance.DEFAULT,
  });
}

export async function getPushToken(): Promise<PushTokenResult> {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') return { ok: false, reason: 'unavailable' };

  // Expo push notifications require a real device to receive remote pushes.
  if (!Device.isDevice) return { ok: false, reason: 'not-physical-device' };

  try {
    const perms = await Notifications.getPermissionsAsync();
    if (perms.status !== 'granted') {
      const req = await Notifications.requestPermissionsAsync();
      if (req.status !== 'granted') return { ok: false, reason: 'permission-denied' };
    }

    await ensureAndroidNotificationChannel();

    const token = await Notifications.getExpoPushTokenAsync();
    const platform: PushPlatform = Platform.OS === 'ios' ? 'ios' : 'android';
    return { ok: true, token: token.data, platform };
  } catch {
    return { ok: false, reason: 'error' };
  }
}

export function addNotificationListeners(deps: {
  onNotificationResponse: (response: Notifications.NotificationResponse) => void;
  onNotificationReceived?: (notification: Notifications.Notification) => void;
}) {
  const subReceived = deps.onNotificationReceived
    ? Notifications.addNotificationReceivedListener(deps.onNotificationReceived)
    : null;

  const subResponse = Notifications.addNotificationResponseReceivedListener(deps.onNotificationResponse);

  return () => {
    subReceived?.remove();
    subResponse.remove();
  };
}

