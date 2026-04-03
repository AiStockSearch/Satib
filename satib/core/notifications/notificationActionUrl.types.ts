import type { AppStackParamList } from '@/navigation/types';

/**
 * Результат whitelist-резолвера `ui.actionUrl` (лента + push).
 * `navigate` — payload для `rootNavigationRef.navigate('App', …)` (вложенный App stack).
 * `params` — `unknown`: допускаются вложенные стеки (например Profile → Settings).
 */
export type NotificationActionResolution =
  | { kind: 'none' }
  | { kind: 'linking'; url: string }
  | {
      kind: 'navigate';
      payload: {
        screen: keyof AppStackParamList;
        params?: unknown;
      };
    };
