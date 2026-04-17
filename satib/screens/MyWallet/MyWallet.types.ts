export type WalletTopUpMethod = {
  id: 'wallet' | 'paynet' | 'click' | 'payme';
  title: string;
};

export type MyWalletViewProps = {
  headerTitle: string;
  amountSectionTitle: string;
  methodSectionTitle: string;
  currencySectionTitle: string;
  amountValue: string;
  amountSuffix: string;
  balanceLabel: string;
  balanceValue: string;
  bonusPillLabel: string;
  chipAmounts: string[];
  methods: WalletTopUpMethod[];
  selectedMethodId: WalletTopUpMethod['id'];
  currencyOptions: { id: string; label: string }[];
  selectedCurrencyId: string;
  totalLabel: string;
  totalValue: string;
  topUpButtonLabel: string;
  bonusHint?: string | null;
  isLoading: boolean;
  onPressBack: () => void;
  onPressAmountChip: (chipAmount: string) => void;
  onChangeAmount: (value: string) => void;
  onSelectMethod: (methodId: WalletTopUpMethod['id']) => void;
  onSelectCurrency: (currencyId: string) => void;
  onPressTopUp: () => void;
};
