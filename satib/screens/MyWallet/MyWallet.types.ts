export type WalletTopUpMethod = {
  id: 'paynet' | 'click' | 'payme';
  title: string;
};

export type MyWalletViewProps = {
  headerTitle: string;
  amountSectionTitle: string;
  methodSectionTitle: string;
  amountValue: string;
  amountSuffix: string;
  balanceLabel: string;
  balanceValue: string;
  bonusPillLabel: string;
  chipAmounts: string[];
  methods: WalletTopUpMethod[];
  selectedMethodId: WalletTopUpMethod['id'];
  totalLabel: string;
  totalValue: string;
  topUpButtonLabel: string;
  bonusHint: string;
  isLoading: boolean;
  onPressBack: () => void;
  onPressAmountChip: (chipAmount: string) => void;
  onChangeAmount: (value: string) => void;
  onSelectMethod: (methodId: WalletTopUpMethod['id']) => void;
  onPressTopUp: () => void;
};
