import type { ComponentProps } from 'react';
import type { SymbolView } from 'expo-symbols';
import type { HomeCopy } from '../Home/Home.types';
export type NotificationsIconName = ComponentProps<typeof SymbolView>['name'];

export type NotificationsItemModel = {
  id: string;
  title: string;
  message: string;
  time: string;
  iconName: NotificationsIconName;
  iconColor: string;
  iconBackground: string;
  avatarUri?: string;
  iconBadgeName?: NotificationsIconName;
  iconBadgeColor?: string;
  iconBadgeBackground?: string;
  unread?: boolean;
  actionLabel?: string;
  actionUrl?: string;
  meta?: Record<string, unknown>;
};

export type NotificationsSectionModel = {
  id: string;
  title: string;
  data: NotificationsItemModel[];
};


export type NotificationsCopy = {
  headerTitle: string;
  emptyTitle: string;
  emptySubtitle: string;
  initialLoadingTitle: string;
  initialLoadingSubtitle: string;
  readAllLabel: string;
  hideLabel: string;
  closeLabel: string;
};

export type NotificationsViewProps = {
  screenBg: string;
  headerTitle: string;
  sections: NotificationsSectionModel[];
  onPressBack: () => void;
  bottomInset: number;
  onPressNotification?: (item: NotificationsItemModel) => void;
  onEndReached?: () => void;
  isInitialLoading?: boolean;
  isRefreshing?: boolean;
  onRefresh?: () => void;
  readAllLabel?: string;
  onReadAll?: () => void;
  emptyTitle?: string;
  emptySubtitle?: string;
  initialLoadingTitle?: string;
  initialLoadingSubtitle?: string;
  copy:NotificationsCopy & HomeCopy;
};

