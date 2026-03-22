import { TurboModuleRegistry } from 'react-native';

let handlerRegistered = false;

const NOTIFICATIONS_HANDLER_MODULE = 'ExpoNotificationsHandlerModule';

function isExpoNotificationsHandlerLinked(): boolean {
  try {
    return TurboModuleRegistry.get(NOTIFICATIONS_HANDLER_MODULE) != null;
  } catch {
    return false;
  }
}

/**
 * Foreground notifications are dropped unless a handler responds in time.
 * @see https://docs.expo.dev/versions/latest/sdk/notifications/
 *
 * We only load `expo-notifications/build/NotificationsHandler` when the native
 * module is present in the current binary. Otherwise `requireNativeModule` runs
 * at import time and throws (RedBox) before any try/catch on `import()` helps.
 *
 * After adding the plugin, run `npx expo run:ios` / `npx expo run:android`.
 */
export async function registerExpoNotificationHandler(): Promise<void> {
  if (handlerRegistered) return;

  if (!isExpoNotificationsHandlerLinked()) {
    if (__DEV__) {
      console.warn(
        '[notifications] ExpoNotificationsHandlerModule not in binary — skip registration. Rebuild: npx expo run:ios (or android).',
      );
    }
    return;
  }

  try {
    const { setNotificationHandler } = await import(
      'expo-notifications/build/NotificationsHandler'
    );
    setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: false,
        shouldSetBadge: false,
      }),
    });
    handlerRegistered = true;
  } catch (e) {
    if (__DEV__) {
      console.warn('[notifications] Failed to register handler:', e);
    }
  }
}
