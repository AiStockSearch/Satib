import type { PublishProgressErrorSummaryVm } from '../../CreateListing.types';

export type PublishListingProgressEntry = {
  id: string;
  line: string;
  kind: 'info' | 'error' | 'success';
};

export type PublishListingProgressModalProps = {
  visible: boolean;
  mode: 'confirm' | 'publishRun';
  confirmTitle: string;
  confirmDescription: string;
  yesLabel: string;
  noLabel: string;
  runTitle: string;
  entries: PublishListingProgressEntry[];
  errorSummary: PublishProgressErrorSummaryVm;
  showRunFooter: boolean;
  retryEnabled: boolean;
  closeLabel: string;
  retryLabel: string;
  publishRunDismissDisabled: boolean;
  onConfirmYes: () => void;
  onConfirmNo: () => void;
  onCloseRun: () => void;
  onRetryRun: () => void;
  testIDPrefix: string;
};
