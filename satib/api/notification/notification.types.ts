export type NotificationUiLevel = 'INFO' | 'WARNING' | 'SUCCESS' | 'CRITICAL' | (string & {});

export type NotificationUiDto = {
  level?: NotificationUiLevel;
  icon?: string;
  title?: string;
  message?: string;
  actionLabel?: string;
  actionUrl?: string;
};

export type NotificationDto = {
  id: string;
  createdAt: string;
  readAt: string | null;
  dismissedAt: string | null;
  ui?: NotificationUiDto;
  meta?: Record<string, unknown>;
  sourceService?: string;
  sourceType?: string;
  sourceEventId?: string;
  userId?: string;
};

export type NotificationFeedQuery = {
  onlyUnread?: boolean;
  limit?: number;
  cursor?: string;
};

export type NotificationFeedResponseDto = {
  items: NotificationDto[];
  nextCursor: string | null;
};

export type UnreadCountDto = {
  count: number;
};

export type MutationResultDto = {
  success: boolean;
  unreadCount: number;
};

export type PushPlatform = 'ios' | 'android';

export type RegisterPushTokenDto = {
  token: string;
  platform: PushPlatform;
  /** Optional: for debugging / routing. Keep stable, no PII. */
  deviceId?: string;
};

export type RegisterPushTokenResultDto = {
  success: boolean;
};

/**
 * Каналы доставки уведомлений (inbox) — **notification-service**.
 * Пути: `GET/PATCH /notification/settings` (`getNotificationSettingsPath`).
 * Не путать с `NotificationSettingsDto` в `users.types.ts` / `GET /me`.
 */
export type NotificationChannelSettingsDto = {
  emailEnabled: boolean;
  smsEnabled: boolean;
  pushEnabled: boolean;
};

export type NotificationChannelSettingsPatchDto = Partial<NotificationChannelSettingsDto>;

