import type { NavigatorScreenParams } from '@react-navigation/native';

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
        source: 'yandex' | 'webview';
      };
      /** Ключ сохранённого поиска (`getSavedSearchQueryKey`) — форма префиллится только этим запросом. */
      focusSavedSearchKey?: string;
      /** Prefill категории (drill-down с Home). */
      initialCategoryLabel?: string;
    }
  | undefined;

export type MapPickerBrowseResult = {
  lat: number;
  lng: number;
  address: string;
};

export type CategoryFiltersMapPickerRouteParams = {
  source: 'yandex' | 'webview';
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
};

/** Экраны стека «Дом» (HomeRouteStack): фильтры и map picker живут только здесь. */
export type HomeStackParamList = {
  /** Лента главной (имя отличается от вкладки `App` → `Home`, чтобы в логах навигации не было `Home > Home`). */
  HomeFeed: undefined;
  HomeSubcategories: { categoryId: string; title?: string } | undefined;
  RealEstateCategory: undefined;
  CategoryFilters: CategoryFiltersRouteParams;
  CategoryFiltersMapPicker: CategoryFiltersMapPickerRouteParams;
};

/** Вложенный стек вкладки «Чаты» (список + диалог). */
export type ChatStackParamList = {
  Chats: undefined;
  ChatDialog: { chatId: string; title: string; listingId?: string };
};

export type AppStackParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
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
  CreateListing: undefined;
  Details: { itemId: string; title?: string; mapPickerBrowseResult?: MapPickerBrowseResult };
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
  MyWallet: undefined;
  NotFound: undefined;
  HowToOrder: undefined;
  RealEstateCategory: undefined;
  CategoryFilters: CategoryFiltersRouteParams;
  CategoryFiltersMapPicker: CategoryFiltersMapPickerRouteParams;
};
