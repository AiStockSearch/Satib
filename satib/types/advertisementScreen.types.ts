import type { RefObject } from 'react';
import type { SearchItem } from '@/components/Modal/SearchableListModal';
import type { AdvertisementStatusStatItem, ListingActionItem, PromotionItem } from '@/components/Modal';
import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';

import type { ScrollPaginatedFlatListHandle } from '@/wrapper/ScrollPaginatedFlatList';
import type { PaymentMethodModalProps } from '@/components/Modal/PaymentMethodModal/PaymentMethodModal.types';

/**
 * Витринные статусы карточки «Мои объявления» (см. `advertisementCardStatusSpec.ts` и фикстуры).
 * Фильтры модалки статусов по-прежнему используют id `archive` / `unpublished` — они мапятся на `withdrawn` / `inactive` в данных списка.
 */
export type AdvertisementStatus =
  | 'active'
  | 'advertised'
  | 'moderation'
  | 'inactive'
  | 'withdrawn';
/** `default` — не передаём `sort` в API (порядок по умолчанию / релевантность на стороне сервера). */
export type AdvertisementSortKey = 'default' | 'new' | 'old' | 'positive' | 'negative' | 'with-photo';

export type AdvertisementCountsModel = {
  views: number;
  likes: number;
  calls: number;
  messages: number;
};

export type AdvertisementItemModel = {
  id: string;
  title: string;
  priceText: string;
  locationText: string;
  createdAt?: string;
  score?: number;
  hasPhoto?: boolean;
  /** Raw backend paid status (for promotions modal mapping). */
  paidStatusCodes?: string[];
  /**
   * Полный список ссылок на фото объявления (в порядке, заданном backend).
   * Пока UI использует только превью (первое фото).
   */
  photoUrls?: string[];
  /** Превью-ссылка для карточки (обычно это первый element из `photoUrls`). */
  thumbnailUrl?: string;
  status: AdvertisementStatus;
  statusText: string;
  statusHint?: string;
  counts: AdvertisementCountsModel;
};

export type AdvertisementViewProps = {
  screenBg: string;
  headerTitle: string;
  /**
   * Бейдж у action «фильтр по статусам» в хедере: **число активных фильтров** (0 = «Все объявления», 1 = выбран один из статусов).
   * Не путать со счётчиками строк в модалке «Статусы объявлений» (`statusListItems[].count`).
   */
  cartCount: number;
  filterLabel: string;
  filterDescription: string;
  sortOptions: SortSelectOption[];
  selectedSortId: string;
  /** Поиск (server-side `search`; в Swagger — «по названию», при расширении бэкенда может покрывать и город). */
  titleSearchValue?: string;
  onTitleSearchChange?: (value: string) => void;
  /** Модалка поиска по названию (открывается с иконки в filter bar). */
  titleSearchModalVisible?: boolean;
  onOpenTitleSearchModal?: () => void;
  onCloseTitleSearchModal?: () => void;
  /** Модалка сортировки (опции перенесены из inline-dropdown). */
  sortModalVisible?: boolean;
  onOpenSortModal?: () => void;
  onCloseSortModal?: () => void;
  /** Placeholder поля поиска в баре экрана. */
  adListSearchPlaceholder?: string;
  items: AdvertisementItemModel[];
  isListLoading?: boolean;
  listErrorText?: string | null;
  onRetryList?: () => void;

  onPressBack: () => void;
  onSelectSorting: (id: string) => void;
  onPressAdvertise: (id: string) => void;
  /** Повторная публикация (неактивно / снято с показа). */
  onPressRepublish?: (id: string) => void;
  onPressEdit: (id: string) => void;
  onPressDelete: (id: string) => void;
  onPressMore: (id: string) => void;
  onPressHeaderStatus: () => void;
  searchModalVisible?: boolean;
  onCloseSearchModal?: () => void;
  searchModalItems?: SearchItem[];
  searchModalLoading?: boolean;
  searchModalErrorText?: string | null;
  searchModalHasMore?: boolean;
  searchModalQuery?: string;
  onSearchModalQueryChange?: (query: string) => void;
  onSearchModalLoadMore?: () => void;
  onSearchModalRetry?: () => void;
  onSearchModalSelect?: (selectedIds: string[]) => void;
  activePromotionsModalVisible?: boolean;
  onCloseActivePromotionsModal?: () => void;
  activePromotionsItems?: PromotionItem[];
  onSelectActivePromotion?: (promotionId: string) => void;
  listingActionsModalVisible?: boolean;
  onCloseListingActionsModal?: () => void;
  onSelectListingAction?: (id: string) => void;
  listingActionItems?: ListingActionItem[];
  listingActionsModalLoading?: boolean;
  deactivateModalVisible?: boolean;
  onConfirmDeactivate?: () => void;
  onCloseDeactivateModal?: () => void;
  statusListModalVisible?: boolean;
  onCloseStatusListModal?: () => void;
  onSelectStatusListItem?: (id: string) => void;
  statusListItems?: AdvertisementStatusStatItem[];
  paymentMethodModalVisible?: boolean;
  onClosePaymentMethodModal?: () => void;
  advertisePayAmount?: number;
  onPayAdvertise?: (payload: { methodId: string | null; bonusEnabled: boolean; payAmount: number }) => void;
  paymentMethodModalGuard?: PaymentMethodModalProps['guard'];
  autoRenewSuccessModalVisible?: boolean;
  onCloseAutoRenewSuccessModal?: () => void;
  autoRenewSuccessTitle?: string;
  autoRenewSuccessDescription?: string;
  autoRenewFailModalVisible?: boolean;
  onCloseAutoRenewFailModal?: () => void;
  onRetryAutoRenew?: () => void;

  inDevelopmentModalVisible?: boolean;
  inDevelopmentTitle?: string;
  inDevelopmentDescription?: string;
  onCloseInDevelopmentModal?: () => void;

  /** Пагинация: ref на ScrollPaginatedFlatList — `appendItems` после ответа API. */
  listRef?: RefObject<ScrollPaginatedFlatListHandle<AdvertisementItemModel> | null>;
  listHasMore?: boolean;
  onListLoadMore?: () => void;
};

/** Срез пропсов для колокированного блока модалок «Мои объявления». */
export type AdvertisementScreenModalsProps = Pick<
  AdvertisementViewProps,
  | 'activePromotionsModalVisible'
  | 'onCloseActivePromotionsModal'
  | 'activePromotionsItems'
  | 'onSelectActivePromotion'
  | 'listingActionsModalVisible'
  | 'onCloseListingActionsModal'
  | 'onSelectListingAction'
  | 'listingActionItems'
  | 'listingActionsModalLoading'
  | 'deactivateModalVisible'
  | 'onConfirmDeactivate'
  | 'onCloseDeactivateModal'
  | 'statusListModalVisible'
  | 'onCloseStatusListModal'
  | 'onSelectStatusListItem'
  | 'statusListItems'
  | 'paymentMethodModalVisible'
  | 'onClosePaymentMethodModal'
  | 'advertisePayAmount'
  | 'onPayAdvertise'
  | 'paymentMethodModalGuard'
  | 'autoRenewSuccessModalVisible'
  | 'onCloseAutoRenewSuccessModal'
  | 'autoRenewSuccessTitle'
  | 'autoRenewSuccessDescription'
  | 'autoRenewFailModalVisible'
  | 'onCloseAutoRenewFailModal'
  | 'onRetryAutoRenew'
  | 'inDevelopmentModalVisible'
  | 'inDevelopmentTitle'
  | 'inDevelopmentDescription'
  | 'onCloseInDevelopmentModal'
>;
