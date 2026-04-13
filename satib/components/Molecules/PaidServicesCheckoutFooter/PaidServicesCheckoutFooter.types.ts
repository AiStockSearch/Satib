export type PaidServicesCheckoutFooterProps = {
  bottomInset: number;
  footerSummaryLeft: string;
  footerTotalFormatted: string;
  proceedLabel: string;
  proceedDisabled: boolean;
  onPressProceed: () => void;
  termsCheckboxLabel: string;
  termsAccepted: boolean;
  onToggleTerms: () => void;
};
