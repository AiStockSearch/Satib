export type ChatItemModel = {
  id: string;
  avatarLetter?: string;
  avatarVariant?: 'default' | 'person' | 'female';
  title: string;
  productText: string;
  previewText: string;
  timeText: string;
  unreadCount?: number;
  isPinned?: boolean;
  isRead?: boolean;
  hasProductThumb?: boolean;
};

export type ChatsViewProps = {
  screenBg: string;
  title: string;
  filterLabel: string;
  supportTitle: string;
  supportSubtitle: string;
  chats: ChatItemModel[];
  onPressBack: () => void;
  onPressChat: (item: ChatItemModel) => void;
  onPressFilter: () => void;
  onPressSearch: () => void;
  /** Счётчик непрочитанных уведомлений (inbox); 0 — без бейджа. */
  notificationUnreadCount: number;
  notificationsAccessibilityLabel: string;
  onPressNotifications: () => void;
};

