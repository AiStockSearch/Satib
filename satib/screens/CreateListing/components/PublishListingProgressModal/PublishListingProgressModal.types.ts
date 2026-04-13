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
  publishRunDismissDisabled: boolean;
  onConfirmYes: () => void;
  onConfirmNo: () => void;
  testIDPrefix: string;
};
