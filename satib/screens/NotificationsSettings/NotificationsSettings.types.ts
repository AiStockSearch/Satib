import type { NotificationToggleItemModel } from '@/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem';

export type NotificationsSettingsViewProps = {
  screenBg: string;
  headerTitle: string;
  description: string;
  items: NotificationToggleItemModel[];
  bottomInset: number;
  onPressBack: () => void;
  onToggle: (id: string) => void;
};

