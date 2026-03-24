import type { RefObject } from 'react';
import type { SearchItem } from '@/components/Modal/SearchableListModal';
import type { AdvertisementStatusStatItem, ListingActionItem, PromotionItem } from '@/components/Modal';
import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';

import type { ScrollPaginatedFlatListHandle } from '@/wrapper/ScrollPaginatedFlatList';

export type AdvertisementStatus = 'active' | 'moderation';
export type AdvertisementSortKey = 'new' | 'old' | 'positive' | 'negative' | 'with-photo';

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
  status: AdvertisementStatus;
  statusText: string;
  statusHint?: string;
  counts: AdvertisementCountsModel;
};

export type AdvertisementViewProps = {
  screenBg: string;
  headerTitle: string;
  cartCount: number;
  filterLabel: string;
  filterDescription: string;
  sortOptions: SortSelectOption[];
  selectedSortId: string;
  items: AdvertisementItemModel[];

  onPressBack: () => void;
  onSelectSorting: (id: string) => void;
  onPressSearch: () => void;
  onPressAdvertise: (id: string) => void;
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
  autoRenewSuccessModalVisible?: boolean;
  onCloseAutoRenewSuccessModal?: () => void;
  autoRenewSuccessTitle?: string;
  autoRenewSuccessDescription?: string;
  autoRenewFailModalVisible?: boolean;
  onCloseAutoRenewFailModal?: () => void;
  onRetryAutoRenew?: () => void;

  /** Пагинация: ref на ScrollPaginatedFlatList — `appendItems` после ответа API. */
  listRef?: RefObject<ScrollPaginatedFlatListHandle<AdvertisementItemModel> | null>;
  listHasMore?: boolean;
  onListLoadMore?: () => void;
};
