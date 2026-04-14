export type SignInSmsStartViewModel = {
  tabLoginLabel: string;
  tabRegisterLabel: string;
  mode: 'login' | 'register';
  phoneLabel: string;
  phonePlaceholder: string;
  submitLabel: string;
  legalPrefixText: string;
  legalLinkText: string;
  selectedCountryTitle: string;
  selectedCountryFlag: string;
  selectedDialCode: string;
  isSubmitting: boolean;
  errorMessage: string | null;
};

export type SignInSmsStartHandlers = {
  onChangeMode: (value: 'login' | 'register') => void;
  onPressCountry: () => void;
  onChangePhone: (rawNationalDigits: string) => void;
  onSubmit: () => void;
  onPressUserAgreement: () => void;
};
