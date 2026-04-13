import type { PaidServicesSelectableRowVm } from '@/screens/PaidServices/PaidServices.types';

export type PaidServicesPackagesViewProps = {
  screenBg: string;
  title: string;
  sectionTitle: string;
  rows: PaidServicesSelectableRowVm[];
  onSelectRow: (id: string) => void;
  promoBannerMessage: string | null;
  termsLinkLabel: string;
  onPressTermsLink: () => void;
  footerSummaryLeft: string;
  footerTotalFormatted: string;
  proceedLabel: string;
  proceedDisabled: boolean;
  onPressProceed: () => void;
  termsCheckboxLabel: string;
  termsAccepted: boolean;
  onToggleTerms: () => void;
  bottomInset: number;
  onPressBack: () => void;
};
