import type { RefObject } from 'react';
import type { AdvertisementStatusStatItem, ListingActionItem, PromotionItem } from '@/components/Modal';
import type { SortChoiceOption } from '@/components/Feature/sort';
import type { AdLocationSnapshotDto } from '@/api/ads/ads.types';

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
/** `default` — каноничный server default (`date_desc`) для `/ads/my`. */
export type AdvertisementSortKey = 'default' | 'new' | 'old' | 'positive' | 'negative' | 'with-photo';

export type AdvertisementCountsModel = {
  views: number;
  likes: number;
  calls: number;
  messages: number;
};

/** Подписи кнопок действий на карточке «Мои объявления» (по смыслу статуса). */
export type AdvertisementListItemActionsCopy = {
  advertiseActive: string;
  advertiseAdvertised: string;
  editModeration: string;
  republish: string;
  /** Подпись для кнопки удаления (иконка корзины), для accessibility и локализации. */
  deleteListing: string;
};

/** Тексты empty / loading / error для списка объявлений. */
export type AdvertisementMyAdsEmptyStateCopy = {
  loadingTitle: string;
  loadingSubtitle: string;
  errorTitle: string;
  retryLabel: string;
  emptyTitle: string;
  emptySubtitle: string;
};

/** Статичные подписи модалок экрана (заголовки и CTA), кроме динамики из VM. */
export type AdvertisementScreenModalsChromeCopy = {
  activePromotionsTitle: string;
  activePromotionsCloseLabel: string;
  deactivateTitle: string;
  deactivateDescription: string;
  deactivatePrimary: string;
  deactivateSecondary: string;
  autoRenewSuccessDefaultTitle: string;
  autoRenewSuccessDefaultDescription: string;
  autoRenewSuccessButton: string;
  autoRenewFailTitle: string;
  autoRenewFailDescription: string;
  autoRenewFailRetry: string;
  autoRenewFailCancel: string;
  inDevelopmentPrimary: string;
  inDevelopmentSecondary: string;
};

export type AdvertisementItemModel = {
  id: string;
  title: string;
  priceText: string;
  /** Нормализованный тип цены для повторного использования в других фичах. */
  priceKind?: 'fixed' | 'negotiable' | 'free' | 'exchange' | 'missing';
  /** Сырая fixed-цена (если есть), чтобы downstream-модули могли форматировать единообразно. */
  priceAmount?: number;
  /** Валюта fixed-цены (если есть). */
  priceCurrency?: string;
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
  locationSnapshot?: AdLocationSnapshotDto;
  status: AdvertisementStatus;
  /** Raw backend status from `/ads/my` for status-modal counters and filtering diagnostics. */
  backendStatus?: 'DRAFT' | 'PENDING_MODERATION' | 'ACTIVE' | 'ARCHIVED' | 'REJECTED' | 'BLOCKED';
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
  statusFilterBadgeCount: number;
  /** Префикс строки футера списка («Всего объявлений:») — готовится в VM через Lingui. */
  listFooterTotalPrefix: string;
  filterLabel: string;
  filterDescription: string;
  sortOptions: SortChoiceOption[];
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
  /** Подписи кнопок на карточке объявления в списке. */
  listItemActionsCopy: AdvertisementListItemActionsCopy;
  /** Тексты пустого / загрузки / ошибки списка. */
  myAdsEmptyStateCopy: AdvertisementMyAdsEmptyStateCopy;
  /** Подписи модалок (хром), кроме динамических title/description из VM. */
  modalsChromeCopy: AdvertisementScreenModalsChromeCopy;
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
  /** Открытие экрана деталей по тапу на заголовок карточки (навигация собирается в VM). */
  onPressListingProduct: (item: AdvertisementItemModel) => void;
  onPressHeaderStatus: () => void;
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
  selectedStatusListItemId?: string;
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

/** Результат VM экрана «Мои объявления» — совпадает с пропсами view. */
export type UseAdvertisementScreenViewModelResult = AdvertisementViewProps;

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
  | 'selectedStatusListItemId'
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
  | 'modalsChromeCopy'
>;
