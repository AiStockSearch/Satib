import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';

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
};

export type PaymentsViewProps = {
  screenBg: string;
  headerTitle: string;
  filterLabel: string;
  filterDescription: string;
  sortOptions: SortSelectOption[];
  selectedSortId: string;
  items: PaymentItemModel[];
  searchValue: string;
  searchModalVisible: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  onPressBack: () => void;
  onSelectSorting: (id: string) => void;
  onPressSearch: () => void;
  onCloseSearchModal: () => void;
  onApplySearch: (value: string) => void;
  onPressItem: (item: PaymentItemModel) => void;
  onRefresh: () => void;
  onLoadMore: () => void;
};

