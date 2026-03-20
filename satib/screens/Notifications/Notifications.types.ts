export type NotificationsItemModel = {
  id: string;
  title: string;
  subtitle: string;
  enabled: boolean;
};

export type NotificationsViewProps = {
  screenBg: string;
  headerTitle: string;
  description: string;
  items: NotificationsItemModel[];
  onPressBack: () => void;
  onToggleItem: (id: string) => void;
  bottomInset: number;
};

