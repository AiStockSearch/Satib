import type { SortChoiceOption } from '@/components/Feature/sort';

export type PaymentsSearchCriteria = {
  amountFrom: string;
  amountTo: string;
  dateFrom: string;
  dateTo: string;
  paymentNumber: string;
  productQuery: string;
};

export const EMPTY_PAYMENTS_SEARCH_CRITERIA: PaymentsSearchCriteria = {
  amountFrom: '',
  amountTo: '',
  dateFrom: '',
  dateTo: '',
  paymentNumber: '',
  productQuery: '',
};

export type PaymentItemModel = {
  id: string;
  title: string;
  amountText: string;
  amountColor: string;
  balanceText: string;
  detailsTitle?: string;
  detailsTitleColor?: string;
  validUntilText?: string;
  orderNumberText: string;
  dateText: string;
  /** Для операций продвижения: открыть соответствующее объявление (Details.itemId). */
  targetAdId?: string;
  /** Опционально для передачи в Details.title. */
  targetAdTitle?: string;
  /** Для локальной сортировки (в абсолюте, без форматирования). */
  amountValue?: number;
  /** UTC timestamp для фильтрации по периоду. */
  transactionTimestamp?: number;
};

export type PaymentsViewProps = {
  screenBg: string;
  headerTitle: string;
  filterLabel: string;
  filterDescription: string;
  sortOptions: SortChoiceOption[];
  sortModalVisible: boolean;
  sortModalCloseLabel: string;
  sortOptionTestIDPrefix: string;
  selectedSortId: string;
  items: PaymentItemModel[];
  searchCriteria: PaymentsSearchCriteria;
  searchModalVisible: boolean;
  hasActiveSearch: boolean;
  searchSummaryText?: string;
  isInitialLoading: boolean;
  isError: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  emptyTitle: string;
  emptySubtitle: string;
  errorTitle: string;
  errorSubtitle: string;
  retryLabel: string;
  onPressBack: () => void;
  onPressOpenSortModal: () => void;
  onCloseSortModal: () => void;
  onSelectSorting: (id: string) => void;
  onPressSearch: () => void;
  onCloseSearchModal: () => void;
  onApplySearch: (criteria: PaymentsSearchCriteria) => void;
  onPressItem: (item: PaymentItemModel) => void;
  onRefresh: () => void;
  onLoadMore: () => void;
};

