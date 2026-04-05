import { APP_ROUTER } from '@/constants/ROUTER';

import type { NotificationActionResolution } from './notificationActionUrl.types';

/**
 * Whitelist v1 (interim, 2026-04-04): канон для mobile до продуктового закрытия RFC Q1–Q2.
 * - Схема приложения: `satib://` (см. `app.json` → `scheme`).
 * - Относительные пути: `/notifications`, `/details/<itemId>`, …
 * - HTTPS: только перечисленные хосты и префиксы путей (`/app/*`, `/notifications`, …).
 */
export const NOTIFICATION_ACTION_URL_ALLOWED_HTTPS_HOSTS = [
  'satib.uz',
  'www.satib.uz',
  'dev.satib.uz',
] as const;

type ParsedParts = {
  segments: string[];
  searchParams: URLSearchParams;
};

function lower(s: string): string {
  return s.trim().toLowerCase();
}

function parseQuery(search: string): URLSearchParams {
  const q = search.startsWith('?') ? search.slice(1) : search;
  return new URLSearchParams(q);
}

function parseNonAbsolute(raw: string): ParsedParts | null {
  const t = raw.trim();
  if (!t) return null;
  if (t.includes('://')) return null;

  const [pathPart, queryPart] = t.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const segments = path.split('/').filter(Boolean).map((s) => lower(s));
  if (segments.length === 0) return null;
  return { segments, searchParams: parseQuery(queryPart ?? '') };
}

function parseAbsolute(raw: string): ParsedParts | null {
  let u: URL;
  try {
    u = new URL(raw.trim());
  } catch {
    return null;
  }

  const protocol = u.protocol.toLowerCase();

  if (protocol === 'satib:') {
    const host = u.hostname ? lower(u.hostname) : '';
    const pathSegs = u.pathname
      .split('/')
      .filter(Boolean)
      .map((s) => lower(s));
    const segments = host ? [host, ...pathSegs] : pathSegs;
    return { segments, searchParams: u.searchParams };
  }

  if (protocol === 'https:') {
    const host = lower(u.hostname);
    const allowed = (NOTIFICATION_ACTION_URL_ALLOWED_HTTPS_HOSTS as readonly string[]).includes(host);
    if (!allowed) return null;
    const pathSegs = u.pathname
      .split('/')
      .filter(Boolean)
      .map((s) => lower(s));
    return { segments: pathSegs, searchParams: u.searchParams };
  }

  return null;
}

function parseParts(raw: string): ParsedParts | null {
  return parseNonAbsolute(raw) ?? parseAbsolute(raw);
}

function stripAppPrefix(segments: string[]): string[] {
  if (segments[0] === 'app' && segments.length > 1) {
    return segments.slice(1);
  }
  return segments;
}

function detailsParams(segments: string[], searchParams: URLSearchParams): { itemId: string } | null {
  const fromQuery = searchParams.get('itemId') ?? searchParams.get('id');
  if (fromQuery && fromQuery.trim()) {
    return { itemId: fromQuery.trim() };
  }
  if (segments[1] && segments[1].trim()) {
    return { itemId: segments[1].trim() };
  }
  return null;
}

function chatDialogParams(
  searchParams: URLSearchParams
): { chatId: string; title: string; listingId?: string } | null {
  const chatId = searchParams.get('chatId') ?? searchParams.get('id');
  if (!chatId?.trim()) return null;
  const title = (searchParams.get('title') ?? '').trim() || 'Chat';
  const listingRaw =
    searchParams.get('listingId') ?? searchParams.get('itemId') ?? searchParams.get('adId');
  const listingTrim = listingRaw?.trim();
  return {
    chatId: chatId.trim(),
    title,
    ...(listingTrim ? { listingId: listingTrim } : {}),
  };
}

/**
 * Чистая функция: строка `actionUrl` → безопасное действие (без произвольного navigate).
 */
export function resolveNotificationActionUrl(raw: string): NotificationActionResolution {
  const parts = parseParts(raw);
  if (!parts) return { kind: 'none' };

  let segments = stripAppPrefix(parts.segments);
  if (segments.length === 0) return { kind: 'none' };

  const head = segments[0];
  const sp = parts.searchParams;

  switch (head) {
    case 'notifications':
      return { kind: 'navigate', payload: { screen: APP_ROUTER.Notifications } };
    case 'chats':
      return {
        kind: 'navigate',
        payload: {
          screen: APP_ROUTER.Chats,
          params: { screen: APP_ROUTER.Chats },
        },
      };
    case 'home':
    case 'feed':
      return {
        kind: 'navigate',
        payload: {
          screen: APP_ROUTER.Home,
          params: { screen: APP_ROUTER.HomeFeed },
        },
      };
    case 'profile':
      return {
        kind: 'navigate',
        payload: {
          screen: APP_ROUTER.Profile,
          params: { screen: APP_ROUTER.Profile },
        },
      };
    case 'favorites':
      return { kind: 'navigate', payload: { screen: APP_ROUTER.Favorites } };
    case 'mywallet':
    case 'wallet':
      return {
        kind: 'navigate',
        payload: {
          screen: APP_ROUTER.Profile,
          params: { screen: APP_ROUTER.MyWallet },
        },
      };
    case 'settings':
      return {
        kind: 'navigate',
        payload: {
          screen: APP_ROUTER.Profile,
          params: { screen: APP_ROUTER.Settings },
        },
      };
    case 'notificationssettings':
      return {
        kind: 'navigate',
        payload: {
          screen: APP_ROUTER.Profile,
          params: { screen: APP_ROUTER.NotificationsSettings },
        },
      };
    case 'details':
    case 'detail': {
      const p = detailsParams(segments, sp);
      if (!p) return { kind: 'none' };
      return { kind: 'navigate', payload: { screen: APP_ROUTER.Details, params: p } };
    }
    case 'chat':
    case 'chatdialog': {
      const p = chatDialogParams(sp);
      if (!p) return { kind: 'none' };
      return {
        kind: 'navigate',
        payload: {
          screen: APP_ROUTER.Chats,
          params: {
            screen: APP_ROUTER.ChatDialog,
            params: p,
          },
        },
      };
    }
    default:
      break;
  }

  return { kind: 'none' };
}
