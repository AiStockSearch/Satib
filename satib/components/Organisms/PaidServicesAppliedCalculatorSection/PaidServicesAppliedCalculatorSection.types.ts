import type { PaidServicesAppliedCalculatorRowVm } from '@/screens/PaidServicesPromotion/types';

export type PaidServicesAppliedCalculatorSectionProps = {
  sectionTitle: string;
  appliedCalculatorRows: PaidServicesAppliedCalculatorRowVm[];
  appliedPerDayLabel: string;
  appliedPerDayValue: string;
  appliedTotalLabel: string;
  appliedTotalValue: string;
};
