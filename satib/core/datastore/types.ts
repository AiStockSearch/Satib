export type SettingsState = Record<string, unknown>;

export type ChatState = {
  unreadCountByChatId: Record<string, number>;
  lastMessageIdByChatId: Record<string, string>;
};

export type NotificationsState = {
  badgeCount: number;
};

export type PaymosMeta = {
  price?: number | string;
  priceValue?: number | string;
  amount?: number | string;
  priceText?: string;
  currency?: string;
  currencyCode?: string;
  image?: string;
  imageUri?: string;
  thumbnail?: string;
  photo?: string;
  location?: string;
  city?: string;
  district?: string;
  [k: string]: unknown;
};

export type PaymosItem = {
  id: string;
  label: string;
  meta?: PaymosMeta;
  [k: string]: unknown;
};

export type FamousSearchQueryObject = {
  query: string;
  categoryPath?: string;
  sortLabel?: string;
  emailEnabled?: boolean;
  [k: string]: unknown;
};

export type FamousSearchQuery = string | FamousSearchQueryObject;

export type FamousState = {
  paymos: PaymosItem[];
  pinnedPaymosIds: string[];
};

export type SearchState = {
  savedQueries: FamousSearchQuery[];
};

export type AppState = {
  settings: SettingsState;
  chat: ChatState;
  notifications: NotificationsState;
  famous: FamousState;
  search: SearchState;
};

export const initialAppState: AppState = {
  settings: {},
  chat: {
    unreadCountByChatId: {},
    lastMessageIdByChatId: {},
  },
  notifications: { badgeCount: 0 },
  famous: {
    paymos: [],
    pinnedPaymosIds: [],
  },
  search: {
    savedQueries: [],
  },
};
