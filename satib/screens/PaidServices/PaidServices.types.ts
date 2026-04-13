import type { PaymentMethodModalScreenProps } from '@/components/Modal/PaymentMethodModal/PaymentMethodModal.types';

import type { PaidServicesMainTabId } from './domain/paidServicesTabId';

export type PaidServicesSelectableRowVm = {
  id: string;
  title: string;
  discountLabel: string;
  totalFormatted: string;
  perUnitFormatted: string;
  perUnitCaption: string;
  selected: boolean;
};

export type PaidServicesViewProps = {
  screenBg: string;
  title: string;
  mainTab: PaidServicesMainTabId;
  packagesTabLabel: string;
  promotionTabLabel: string;
  onChangeMainTab: (tab: PaidServicesMainTabId) => void;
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
  paymentSheet: Pick<
    PaymentMethodModalScreenProps,
    | 'visible'
    | 'title'
    | 'closeLabel'
    | 'methods'
    | 'selectedMethodId'
    | 'bonusEnabled'
    | 'bonusLabel'
    | 'payLabel'
    | 'onClose'
    | 'onSelectMethod'
    | 'onToggleBonus'
    | 'onPay'
  >;
};
