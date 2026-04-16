export type PriceContactsWizardMode = 'price' | 'free' | 'exchange';
export type PriceContactsWizardCurrency = 'UZS' | 'KZT' | 'TJS' | 'USD';

export type PriceContactsWizardCopy = {
  priceTabLabel: string;
  freeTabLabel: string;
  exchangeTabLabel: string;

  modeHintPrice?: string;
  modeHintFree?: string;
  modeHintExchange?: string;
  modeHintNegotiable?: string;

  priceLabel: string;
  pricePlaceholder: string;
  currencyLabel: string;
  currencyOptions: Record<PriceContactsWizardCurrency, string>;

  negotiableLabel: string;
  contactPhoneLabel: string;
  contactPhonePlaceholder: string;
};

export type PriceContactsWizardProps = {
  mode: PriceContactsWizardMode;

  priceAmount: string;
  priceCurrency: PriceContactsWizardCurrency;
  negotiable: boolean;
  exchangePossible: boolean;
  contactPhone: string;

  onChangeMode: (mode: PriceContactsWizardMode) => void;
  onChangePriceAmount: (v: string) => void;
  onChangePriceCurrency: (v: PriceContactsWizardCurrency) => void;
  onToggleNegotiable: (next: boolean) => void;
  onChangeContactPhone: (v: string) => void;

  copy: PriceContactsWizardCopy;
};

export type PriceContactsWizardViewStyles = {
  root: object;
  tabsRow: object;
  tabLabelText: object;
  modeHintText: object;
  currencyTabsBlock: object;
  currencyChecklist: object;
  fieldBlock: object;
  row: object;
  negotiableRow: object;
  rowLabel: object;
};

export type PriceContactsWizardViewProps = {
  mode: PriceContactsWizardMode;
  priceAmount: string;
  priceCurrency: PriceContactsWizardCurrency;
  negotiable: boolean;
  contactPhone: string;
  copy: PriceContactsWizardCopy;
  styles: PriceContactsWizardViewStyles;

  onPressMode: (mode: PriceContactsWizardMode) => void;
  onChangePriceAmount: (v: string) => void;
  onChangePriceCurrency: (v: PriceContactsWizardCurrency) => void;
  onToggleNegotiable: (next: boolean) => void;
  onChangeContactPhone: (v: string) => void;
};

