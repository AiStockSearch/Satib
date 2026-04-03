import type { NotificationToggleItemModel } from '@/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem';

export type NotificationsSettingsInfoRow = {
  kind: 'info';
  id: string;
  message: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

export type NotificationsSettingsSectionRow = {
  kind: 'sectionHeader';
  id: string;
  title: string;
};

export type NotificationsSettingsToggleRow = {
  kind: 'toggle';
  item: NotificationToggleItemModel;
};

export type NotificationsSettingsRow =
  | NotificationsSettingsSectionRow
  | NotificationsSettingsToggleRow
  | NotificationsSettingsInfoRow;

export type NotificationsSettingsViewProps = {
  descriptionColor: string;
  headerTitle: string;
  description: string;
  rows: NotificationsSettingsRow[];
  bottomInset: number;
  onPressBack: () => void;
  onToggle: (id: string) => void;
};
