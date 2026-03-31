export type CreateReviewModalProps = {
  visible: boolean;
  closeLabel?: string;
  showCloseButton?: boolean;
  title?: string;
  subtitle?: string;
  ratingLabel?: string;
  commentLabel?: string;
  inputPlaceholder?: string;
  submitLabel?: string;
  rating: number;
  comment: string;
  submitLoading?: boolean;
  onClose: () => void;
  onChangeRating: (rating: number) => void;
  onChangeComment: (value: string) => void;
  onSubmit: () => void;
};

export type CreateReviewModalScreenProps = {
  visible: boolean;
  closeLabel: string;
  showCloseButton?: boolean;
  title: string;
  subtitle?: string;
  ratingLabel: string;
  commentLabel: string;
  inputPlaceholder: string;
  submitLabel: string;
  rating: number;
  comment: string;
  submitLoading: boolean;
  onClose: () => void;
  onChangeRating: (rating: number) => void;
  onChangeComment: (value: string) => void;
  onSubmit: () => void;
};
