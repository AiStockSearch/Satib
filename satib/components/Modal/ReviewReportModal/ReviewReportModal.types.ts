export type ReviewReportReasonItem = {
  id: string;
  label: string;
};

export type ReviewReportPayload = {
  reasons: string[];
  comment: string;
};

export type ReviewReportModalProps = {
  visible: boolean;
  closeLabel?: string;
  showCloseButton?: boolean;
  title?: string;
  reasonsTitle?: string;
  commentLabel?: string;
  commentPlaceholder?: string;
  submitLabel?: string;
  cancelLabel?: string;
  selectedReasonIds: string[];
  comment: string;
  reasons: ReviewReportReasonItem[];
  onClose: () => void;
  onToggleReason: (reasonId: string) => void;
  onChangeComment: (comment: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
};

export type ReviewReportModalScreenProps = {
  visible: boolean;
  closeLabel: string;
  showCloseButton?: boolean;
  title: string;
  reasonsTitle: string;
  commentLabel: string;
  commentPlaceholder: string;
  submitLabel: string;
  cancelLabel: string;
  selectedReasonIds: string[];
  comment: string;
  reasons: ReviewReportReasonItem[];
  onClose: () => void;
  onToggleReason: (reasonId: string) => void;
  onChangeComment: (comment: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
};
