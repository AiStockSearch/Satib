export type ReviewReplyModalProps = {
  visible: boolean;
  closeLabel?: string;
  showCloseButton?: boolean;
  title?: string;
  inputPlaceholder?: string;
  inputMaxLength?: number;
  submitLabel?: string;
  value: string;
  submitLoading?: boolean;
  onClose: () => void;
  onChangeValue: (value: string) => void;
  onSubmit: () => void;
};

export type ReviewReplyModalScreenProps = {
  visible: boolean;
  closeLabel: string;
  showCloseButton?: boolean;
  title: string;
  inputPlaceholder: string;
  inputMaxLength?: number;
  submitLabel: string;
  value: string;
  submitLoading: boolean;
  onClose: () => void;
  onChangeValue: (value: string) => void;
  onSubmit: () => void;
};
