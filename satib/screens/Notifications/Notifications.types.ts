import type { ComponentProps } from 'react';
import type { SymbolView } from 'expo-symbols';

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
};

export type NotificationsSectionModel = {
  id: string;
  title: string;
  data: NotificationsItemModel[];
};

export type NotificationsViewProps = {
  screenBg: string;
  headerTitle: string;
  sections: NotificationsSectionModel[];
  onPressBack: () => void;
  bottomInset: number;
  onPressNotification?: (id: string) => void;
};

