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
};

export type PaymentsViewProps = {
  screenBg: string;
  headerTitle: string;
  filterLabel: string;
  filterDescription: string;
  sortOptions: SortSelectOption[];
  selectedSortId: string;
  items: PaymentItemModel[];
  onPressBack: () => void;
  onSelectSorting: (id: string) => void;
  onPressSearch: () => void;
};

