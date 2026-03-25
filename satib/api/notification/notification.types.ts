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

