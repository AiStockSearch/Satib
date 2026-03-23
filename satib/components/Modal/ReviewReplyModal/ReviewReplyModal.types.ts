export type ReviewReplyModalProps = {
  visible: boolean;
  closeLabel?: string;
  showCloseButton?: boolean;
  title?: string;
  inputPlaceholder?: string;
  submitLabel?: string;
  value: string;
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
  submitLabel: string;
  value: string;
  onClose: () => void;
  onChangeValue: (value: string) => void;
  onSubmit: () => void;
};
