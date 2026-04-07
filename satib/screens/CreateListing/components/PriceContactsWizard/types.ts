export type PriceContactsWizardMode = 'price' | 'free' | 'exchange';

export type PriceContactsWizardCopy = {
  priceTabLabel: string;
  freeTabLabel: string;
  exchangeTabLabel: string;

  priceLabel: string;
  pricePlaceholder: string;
  currencySuffix: string;

  negotiableLabel: string;
  contactPhoneLabel: string;
  contactPhonePlaceholder: string;
};

export type PriceContactsWizardProps = {
  mode: PriceContactsWizardMode;

  priceAmount: string;
  negotiable: boolean;
  exchangePossible: boolean;
  contactPhone: string;

  onChangeMode: (mode: PriceContactsWizardMode) => void;
  onChangePriceAmount: (v: string) => void;
  onToggleNegotiable: (next: boolean) => void;
  onChangeContactPhone: (v: string) => void;

  copy: PriceContactsWizardCopy;
};

export type PriceContactsWizardViewStyles = {
  root: object;
  tabsRow: object;
  fieldBlock: object;
  row: object;
  rowLabel: object;
  currencyText: object;
};

export type PriceContactsWizardViewProps = {
  mode: PriceContactsWizardMode;
  priceAmount: string;
  negotiable: boolean;
  contactPhone: string;
  copy: PriceContactsWizardCopy;
  styles: PriceContactsWizardViewStyles;

  onPressMode: (mode: PriceContactsWizardMode) => void;
  onChangePriceAmount: (v: string) => void;
  onToggleNegotiable: (next: boolean) => void;
  onChangeContactPhone: (v: string) => void;
};

