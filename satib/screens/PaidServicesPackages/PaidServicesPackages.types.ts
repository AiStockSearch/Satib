import type { PaidServicesSelectableRowVm } from '@/screens/PaidServices/PaidServices.types';
import type { ViewStyle, TextStyle } from 'react-native';

export type PaidServicesPackagesCopy = {
  title: string;
  sectionTitle: string;
  termsLinkLabel: string;
  footerSummaryLeft: string;
  footerTotalFormatted: string;
  proceedLabel: string;
  termsCheckboxLabel: string;
};

export type PaidServicesPackagesCustomStyles = {
  screen: ViewStyle;
  termsLink: ViewStyle;
  termsLinkText: TextStyle;
  scrollPad: ViewStyle;
};

export type PaidServicesPackagesStateModel = {
  status: 'loading' | 'empty' | 'error' | 'content';
};

export type PaidServicesPackagesViewProps = {
  copy: PaidServicesPackagesCopy;
  customStyles: PaidServicesPackagesCustomStyles;
  stateModel: PaidServicesPackagesStateModel;
  rows: PaidServicesSelectableRowVm[];
  onSelectRow: (id: string) => void;
  promoBannerMessage: string | null;
  onPressTermsLink: () => void;
  proceedDisabled: boolean;
  onPressProceed: () => void;
  termsAccepted: boolean;
  onToggleTerms: () => void;
  bottomInset: number;
  onPressBack: () => void;
};
