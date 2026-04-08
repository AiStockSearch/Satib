import type { AppRestyleTheme } from '@/theme';
import type { NotificationDto, NotificationUiLevel } from '@/api/notification';

import type { NotificationsItemModel, NotificationsSectionModel } from '../Notifications.types';

type NotificationLevelPalette = {
  iconName: NotificationsItemModel['iconName'];
  iconColor: string;
  iconBackground: string;
};

function safeDate(value: string): Date | null {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

function formatDateShort(d: Date): string {
  const dd = pad2(d.getDate());
  const mm = pad2(d.getMonth() + 1);
  const yy = String(d.getFullYear()).slice(-2);
  return `${dd}.${mm}.${yy}`;
}

export function computeNotificationTimeParts(
  createdAt: string,
  now: Date = new Date()
):
  | { kind: 'minutesAgo'; minutes: number }
  | { kind: 'hoursAgo'; hours: number }
  | { kind: 'date'; value: string }
  | { kind: 'unknown' } {
  const created = safeDate(createdAt);
  if (!created) return { kind: 'unknown' };

  const diffMs = Math.max(0, now.getTime() - created.getTime());
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 60) {
    const minutes = Math.max(1, diffMin);
    return { kind: 'minutesAgo', minutes };
  }

  const diffHr = Math.floor(diffMs / 3600000);
  if (diffHr < 24) {
    const hours = Math.max(1, diffHr);
    return { kind: 'hoursAgo', hours };
  }

  return { kind: 'date', value: formatDateShort(created) };
}

export function mapLevelToPalette(level: NotificationUiLevel | undefined, colors: AppRestyleTheme['colors']): NotificationLevelPalette {
  const normalized = (level ?? '').trim().toUpperCase();

  if (normalized === 'SUCCESS') {
    return {
      iconName: { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' } as const,
      iconColor: colors.notificationFeedSuccessIcon,
      iconBackground: colors.notificationFeedSuccessWash,
    };
  }

  if (normalized === 'WARNING') {
    return {
      iconName: { ios: 'exclamationmark.triangle.fill', android: 'warning', web: 'warning' } as const,
      iconColor: colors.notificationFeedWarningIcon,
      iconBackground: colors.notificationFeedWarningWash,
    };
  }

  if (normalized === 'CRITICAL' || normalized === 'ERROR') {
    return {
      iconName: { ios: 'xmark.octagon.fill', android: 'error', web: 'error' } as const,
      iconColor: colors.notificationFeedHeartIcon,
      iconBackground: colors.notificationFeedCriticalWash,
    };
  }

  return {
    iconName: { ios: 'info.circle.fill', android: 'info', web: 'info' } as const,
    iconColor: colors.notificationFeedInfoIcon,
    iconBackground: colors.notificationFeedInfoWash,
  };
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function dayDiff(a: Date, b: Date): number {
  const ad = startOfDay(a).getTime();
  const bd = startOfDay(b).getTime();
  return Math.round((ad - bd) / 86400000);
}

export function buildNotificationSections(params: {
  items: NotificationDto[];
  colors: AppRestyleTheme['colors'];
  now?: Date;
  labels: { today: string; yesterday: string; earlier: string };
  formatTime: (createdAt: string, now: Date) => string;
  fallbackTitle: string;
}): NotificationsSectionModel[] {
  const now = params.now ?? new Date();

  const todayItems: NotificationsItemModel[] = [];
  const yesterdayItems: NotificationsItemModel[] = [];
  const earlierItems: NotificationsItemModel[] = [];

  params.items.forEach((dto) => {
    if (dto.dismissedAt != null) {
      return;
    }
    const created = safeDate(dto.createdAt);
    const diffDays = created ? dayDiff(now, created) : 999;
    const ui = dto.ui;
    const palette = mapLevelToPalette(ui?.level, params.colors);

    const item: NotificationsItemModel = {
      id: dto.id,
      title: ui?.title?.trim() || params.fallbackTitle,
      message: ui?.message?.trim() || '',
      time: params.formatTime(dto.createdAt, now),
      iconName: palette.iconName,
      iconColor: palette.iconColor,
      iconBackground: palette.iconBackground,
      unread: dto.readAt == null,
      actionLabel: ui?.actionLabel,
      actionUrl: ui?.actionUrl,
      meta: dto.meta,
    };

    if (diffDays === 0) todayItems.push(item);
    else if (diffDays === 1) yesterdayItems.push(item);
    else earlierItems.push(item);
  });

  const out: NotificationsSectionModel[] = [];
  if (todayItems.length) out.push({ id: 'today', title: params.labels.today, data: todayItems });
  if (yesterdayItems.length) out.push({ id: 'yesterday', title: params.labels.yesterday, data: yesterdayItems });
  if (earlierItems.length) out.push({ id: 'earlier', title: params.labels.earlier, data: earlierItems });
  return out;
}

