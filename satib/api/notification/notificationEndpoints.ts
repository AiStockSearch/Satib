export function getNotificationFeedPath(): string {
  return '/notification/feed';
}

export function getNotificationUnreadCountPath(): string {
  return '/notification/unread-count';
}

export function getNotificationReadPath(id: string): string {
  return `/notification/${encodeURIComponent(id)}/read`;
}

export function getNotificationReadLogPath(): string {
  return '/notification/{id}/read';
}

export function getNotificationDismissPath(id: string): string {
  return `/notification/${encodeURIComponent(id)}/dismiss`;
}

export function getNotificationDismissLogPath(): string {
  return '/notification/{id}/dismiss';
}

export function getNotificationReadAllPath(): string {
  return '/notification/read-all';
}

export function getNotificationPushTokenPath(): string {
  return '/notification/push-token';
}

/** GET + PATCH — каналы доставки inbox (notification-service), не users `/me`. */
export function getNotificationSettingsPath(): string {
  return '/notification/settings';
}

