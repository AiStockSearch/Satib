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
  items: PaymentItemModel[];
  onPressBack: () => void;
  onPressFilter: () => void;
  onPressSearch: () => void;
};

