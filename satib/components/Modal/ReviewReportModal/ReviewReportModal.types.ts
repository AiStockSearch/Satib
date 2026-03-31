export type ReviewReportReasonItem = {
  id: string;
  label: string;
};

/** reasons — id выбранных пунктов из props.reasons. */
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
  /** Подсказка под списком причин, если ничего не выбрано (валидация). */
  reasonsEmptyHint?: string;
  commentLabel?: string;
  commentPlaceholder?: string;
  submitLabel?: string;
  cancelLabel?: string;
  submitLoading?: boolean;
  selectedReasonIds: string[];
  comment: string;
  reasons: ReviewReportReasonItem[];
  onClose: () => void;
  onToggleReason: (reasonId: string) => void;
  onChangeComment: (comment: string) => void;
  onSubmit: (payload: ReviewReportPayload) => void;
  onCancel: () => void;
};

export type ReviewReportModalScreenProps = {
  visible: boolean;
  closeLabel: string;
  showCloseButton?: boolean;
  title: string;
  reasonsTitle: string;
  reasonsEmptyHint?: string;
  commentLabel: string;
  commentPlaceholder: string;
  submitLabel: string;
  cancelLabel: string;
  submitLoading?: boolean;
  selectedReasonIds: string[];
  comment: string;
  reasons: ReviewReportReasonItem[];
  onClose: () => void;
  onToggleReason: (reasonId: string) => void;
  onChangeComment: (comment: string) => void;
  onSubmit: (payload: ReviewReportPayload) => void;
  onCancel: () => void;
};
