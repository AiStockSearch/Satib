import type { NavigatorScreenParams } from '@react-navigation/native';

import type { AdListItemDto } from '@/api/ads/ads.types';
import type { AdLocationSnapshotDto } from '@/api/ads/ads.types';
import type { PaidServicesStackParamList } from '@/screens/PaidServices/flow/PaidServicesFlowParamList';

export type PlaceholderFeatureKey =
  | 'language'
  | 'location'
  | 'partners'
  | 'ati'
  | 'ati-exit'
  | 'help'
  | 'support';

export type MenuStackParamList = {
  MenuHome: undefined;
  MenuCategory: { categoryId: string; title: string };
  MenuSubcategory: {
    categoryId: string;
    categoryTitle: string;
    subcategoryId: string;
    subcategoryTitle: string;
  };
  MenuLocation: undefined;
  Placeholder: { feature: PlaceholderFeatureKey; title: string; description?: string } | undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  App: NavigatorScreenParams<AppStackParamList>;
  Modal: { from?: 'tab-one' | 'tab-two' } | undefined;
};

export type AuthStackParamList = {
  /** Заглушка входа (dev / fallback). */
  SignIn: undefined;
  SignInPassword: undefined;
  SignInSmsStart: { initialMode?: 'login' | 'register' } | undefined;
  SignInSmsConfirm: { phone: string; mode: 'login' | 'register'; initialCode?: string };
};

export type CategoryFiltersRouteParams =
  | {
    pickedMap?: {
      lat: number;
      lng: number;
      address: string;
      source: 'webview';
    };
    /** Ключ сохранённого поиска (`getSavedSearchQueryKey`) — форма префиллится только этим запросом. */
    focusSavedSearchKey?: string;
    /** Prefill категории (drill-down с Home). */
    initialCategoryLabel?: string;
    /** Глобальный id листа/узла каталога — префилл `categoryPath` в фильтрах по дереву. */
    initialCategoryId?: string;
    searchQuery?: string;
  }
  | undefined;

export type MapPickerBrowseResult = {
  lat: number;
  lng: number;
  address: string;
};

export type CategoryFiltersMapPickerRouteParams = {
  source: 'webview';
  initialAddress?: string;
  initialLat?: number;
  initialLng?: number;
  /** Подпись населённого пункта в шапке карты (например первая часть location из фильтров). */
  cityLabel?: string;
  /** Число активных фильтров для бейджа на кнопке фильтра в шапке. */
  activeFiltersCount?: number;
  /** true: открыто с экрана объявления — «Сохранить» только закрывает экран, без записи в фильтры */
  browseOnly?: boolean;
  /** При browseOnly: вернуть выбранную точку на экран объявления (id из листинга). */
  browseReturnItemId?: string;
  browseReturnTitle?: string;
  /** true — не показывать блок широта/долгота/адрес (только карта и кнопки). */
  hideCoordinateFields?: boolean;
  /** true — скрыть только поле адреса (координаты остаются), если форма видна. */
  hideAddressField?: boolean;
  /** true — скрыть кнопку выбора режима (поиск по адресу/пин/моё местоположение). */
  hideTopBarFilter?: boolean;
};

/** Экраны стека «Дом» (HomeRouteStack): фильтры и map picker живут только здесь. */
export type HomeStackParamList = {
  /** Лента главной (имя отличается от вкладки `App` → `Home`, чтобы в логах навигации не было `Home > Home`). */
  HomeFeed: undefined;
  HomeSearch:
  | {
    /** Prefill категории для перехода к фильтрам из HomeSearch. */
    initialCategoryId?: string;
    initialCategoryLabel?: string;
    searchQuery?: string;
    /** UUID категории для `/ads/search` после применения CategoryFilters. */
    searchCategoryId?: string;
    /** Регион (slug), query `region`. */
    searchRegion?: string;
    searchMinPrice?: number;
    searchMaxPrice?: number;
    searchDynamicAttributes?: Record<string, string | number | boolean>;
    /** Краткая строка фильтров под шапкой поиска. */
    searchFiltersSummary?: string;
  }
  | undefined;
  HomeSubcategories: { categoryId: string; title?: string };
  /** Хаб категории (плитки детей, карусель, лента) из главной. */
  RealEstateCategory: { categoryId: string; title?: string } | undefined;
  CategoryFilters: CategoryFiltersRouteParams;
  CategoryFiltersMapPicker: CategoryFiltersMapPickerRouteParams;
};

/** Вложенный стек вкладки «Чаты» (список + диалог). */
export type ChatStackParamList = {
  Chats: undefined;
  ChatDialog: { chatId: string; title: string; listingId?: string; blockedByMe?: boolean };
  Help: undefined;
};

export type AppStackParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
  Menu: NavigatorScreenParams<MenuStackParamList>;
  Profile: undefined;
  Settings: undefined;
  About: undefined;
  Favorites: undefined;
  Chats: NavigatorScreenParams<ChatStackParamList>;
  OurCompany: undefined;
  Contacts: undefined;
  Policy: { variant?: 'privacy' | 'terms' | 'offer' } | undefined;
  EditContacts: undefined;
  EditEmail: undefined;
  RequisitesSettings: undefined;
  CreateListing:
  | {
    /** По умолчанию create; republish/edit — PATCH существующего объявления (edit — полный мастер с шага 0). */
    flowMode?: 'create' | 'republish' | 'edit';
    sourceAdId?: string;
    initialStep?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
    /** Снимок строки списка «Мои объявления» для гидратации (не черновик мастера). */
    republishListItem?: AdListItemDto;
  }
  | undefined;
  Details: {
    itemId: string;
    title?: string;
    locationSnapshot?: AdLocationSnapshotDto;
    mapPickerBrowseResult?: MapPickerBrowseResult;
    /**
     * Bridge v1: локализованный fallback цены/лейбла из карточки списка.
     * Нужен, потому что `AdDetailsResponseDto` пока не содержит `isFree/isExchange/isNegotiable`.
     */
    priceHint?: { kind: 'fixed' | 'free' | 'exchange' | 'negotiable' | 'unknown'; text: string };
  };
  DetailsMap: {
    itemId?: string;
    title?: string;
    latitude?: number;
    longitude?: number;
    address?: string;
    priceLabel?: string;
    urgentLabel?: string;
    imageUris?: string[];
    characteristicsLine?: string;
    sellerPhone?: string;
    existingChatId?: string;
    source?: DetailsMapStreamSource;
    query?: DetailsMapStreamQuery;
    initialItemId?: string;
  };
  RealtyMap: {
    categoryId?: string;
    initialSubcategory?: 'all' | 'buy-home' | 'travel' | 'long-rent' | 'commercial' | 'other';
  } | undefined;
  Notifications: undefined;
  NotificationsSettings: undefined;
  Advertisement: undefined;
  Reviews:
  | {
    mode?: 'my' | 'seller';
    sellerId?: string;
    sellerName?: string;
    /** Объявление, по которому покупатель оставляет отзыв (с экрана Details). */
    adId?: string;
    adTitle?: string;
    /** Один раз открыть модалку создания отзыва после перехода с карточки объявления. */
    openCreateReview?: boolean;
  }
  | undefined;
  Payments: undefined;
  PaidServicesFlow: NavigatorScreenParams<PaidServicesStackParamList> | undefined;
  MyWallet: undefined;
  NotFound: undefined;
  HowToOrder: undefined;
  RealEstateCategory: { categoryId: string; title?: string } | undefined;
  CategoryFilters: CategoryFiltersRouteParams;
  CategoryFiltersMapPicker: CategoryFiltersMapPickerRouteParams;
};

export type DetailsMapStreamSource = 'search' | 'subcategory';

export type DetailsMapSearchQuery = {
  query?: string;
  sortBy?: 'views:desc' | 'price:asc' | 'price:desc' | 'createdAt:desc' | 'createdAt:asc';
  categoryId?: string;
  region?: string;
  minPrice?: number;
  maxPrice?: number;
  dynamicAttributes?: Record<string, string | number | boolean>;
  displayCurrency?: string;
};

export type DetailsMapSubcategoryQuery = {
  sortBy?: 'views:desc' | 'price:asc' | 'price:desc' | 'createdAt:desc' | 'createdAt:asc';
  categoryId?: string;
  listFilterParams?: Record<string, string | number | boolean | undefined>;
};

export type DetailsMapStreamQuery = DetailsMapSearchQuery | DetailsMapSubcategoryQuery;

export type DetailsMapStreamContext = {
  source: DetailsMapStreamSource;
  query: DetailsMapStreamQuery;
};
