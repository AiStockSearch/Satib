export type ChatItemModel = {
  id: string;
  avatarLetter?: string;
  avatarVariant?: 'default' | 'person' | 'female';
  title: string;
  /** Заголовок в шапке ChatDialog: объявление, если есть, иначе как в списке (собеседник). */
  dialogHeaderTitle: string;
  /** Id объявления для навигации на Details из шапки чата. */
  listingId?: string;
  /** Обложка объявления в строке списка (не аватар собеседника). */
  productThumbUri?: string;
  productText: string;
  previewText: string;
  timeText: string;
  unreadCount?: number;
  isPinned?: boolean;
  isRead?: boolean;
  adPrice?: string;
  hasProductThumb?: boolean;
  blockedByMe?: boolean;
};

export type ChatsFilterId = 'all' | 'archived' | 'unread' | 'important';

export const CHATS_FILTER_IDS: readonly ChatsFilterId[] = ['all', 'archived', 'unread', 'important'] as const;

export function isChatsFilterId(value: string): value is ChatsFilterId {
  return (CHATS_FILTER_IDS as readonly string[]).includes(value);
}

export type ChatsViewProps = {
  screenBg: string;
  title: string;
  filterLabel: string;
  supportTitle: string;
  supportSubtitle: string;
  emptyState: {
    title: string;
    subtitle: string;
  };
  chats: ChatItemModel[];
  onPressBack: () => void;
  onPressChat: (item: ChatItemModel) => void;
  onPressFilter: () => void;
  onPressSearch: () => void;
  onPressSupport: () => void;
  /** Счётчик непрочитанных уведомлений (inbox); 0 — без бейджа. */
  notificationUnreadCount: number;
  notificationsAccessibilityLabel: string;
  onPressNotifications: () => void;
};

