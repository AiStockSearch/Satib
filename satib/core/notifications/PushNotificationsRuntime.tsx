import { notificationApi } from '@/api/notification';
import type { EventBus } from '@/core/events';
import { ConsoleLogger } from '@/core/logger';
import { rootNavigationRef } from '@/navigation/navigationRef';
import { useAuth } from '@/navigation/auth/AuthContext';
import { crashlytics } from '@/core/crashlytics';
import * as Linking from 'expo-linking';
import { useEffect, useMemo } from 'react';
import { Platform } from 'react-native';

import { normalizeExpoPushToPushReceivedMeta } from './expoPushNormalize';
import { addNotificationListeners, getPushToken } from './pushNotifications';
import { extractPushNotificationId, recordPushStagingFromDelivery } from './pushNotificationStaging';

function getActionUrlFromNotificationData(data: unknown): string | null {
  if (!data || typeof data !== 'object') return null;
  const anyData = data as Record<string, unknown>;
  const url = anyData.actionUrl ?? anyData.url ?? anyData.deeplink;
  return typeof url === 'string' && url.trim().length > 0 ? url.trim() : null;
}

export function PushNotificationsRuntime({ eventBus }: { eventBus: EventBus }): null {
  const { isSignedIn } = useAuth();
  const logger = useMemo(
    () => new ConsoleLogger({ debugEnabled: __DEV__, prefix: '[notification.bridge]' }),
    []
  );

  useEffect(() => {
    const removeListeners = addNotificationListeners({
      onNotificationReceived: (notification) => {
        const meta = normalizeExpoPushToPushReceivedMeta(notification);
        if (meta?.type === 'notification') {
          recordPushStagingFromDelivery({ meta, notification, isSignedIn });
        }
        if (meta) {
          const hasNotificationId = extractPushNotificationId(meta) != null;
          logger.info('notification.bridge.received', {
            event: 'notification.bridge',
            reason: 'foreground',
            type: meta.type,
            hasNotificationId,
          });
        } else {
          logger.info('notification.bridge.skipped', {
            event: 'notification.bridge',
            reason: 'foreground',
            detail: 'no_meta',
          });
        }
        if (!isSignedIn || !meta) return;
        eventBus.emit('push:received', meta);
      },
      onNotificationResponse: (response) => {
        const data = response.notification.request.content.data;
        const url = getActionUrlFromNotificationData(data);
        if (!url) return;

        // Prefer navigation if it's an internal route; fall back to Linking.
        if (rootNavigationRef.isReady()) {
          // Minimal safe strategy: open via Linking to reuse app routing rules.
          void Linking.openURL(url).catch(() => undefined);
          return;
        }
        void Linking.openURL(url).catch(() => undefined);
      },
    });

    return () => {
      removeListeners();
    };
  }, [eventBus, isSignedIn, logger]);

  useEffect(() => {
    if (!isSignedIn) return;

    let disposed = false;

    const boot = async () => {
      const tokenRes = await getPushToken();
      if (disposed) return;

      if (!tokenRes.ok) {
        logger.info('push.token.skip', { reason: tokenRes.reason });
        return;
      }

      try {
        await notificationApi.registerPushToken({
          token: tokenRes.token,
          platform: tokenRes.platform,
        });
        logger.info('push.token.registered', { platform: tokenRes.platform });
      } catch (e) {
        // Backend may not have the endpoint yet; don't break UX.
        const msg = e instanceof Error ? e.message : 'registerPushToken failed';
        logger.error('push.token.register.error', { message: msg });
        crashlytics.recordError(e, {
          name: 'PushTokenRegisterFailed',
          attributes: { platform: Platform.OS },
        });
      }
    };

    void boot();

    return () => {
      disposed = true;
    };
  }, [isSignedIn, logger]);

  return null;
}

