import type { ReviewReportPayload } from '@/components/Modal';
import type { ReviewActionItem } from '@/components/Modal/ReviewActionsModal';

export type ReviewsDistributionItem = {
  stars: 1 | 2 | 3 | 4 | 5;
  percent: number;
};

export type ReviewReplyModel = {
  authorName: string;
  dateText: string;
  text: string;
};

export type ReviewItemModel = {
  id: string;
  authorName: string;
  dateText: string;
  productText: string;
  text: string;
  rating: number;
  reply?: ReviewReplyModel;
};

export type ReviewsViewProps = {
  screenBg: string;
  title: string;
  averageRatingText: string;
  summarySubtitle: string;
  /** Число отзывов под рейтингом (строка уже сформатирована в Connected). */
  summaryReviewsCountLabel: string;
  summaryHint: string;
  distribution: ReviewsDistributionItem[];
  reviews: ReviewItemModel[];
  onPressBack: () => void;
  onPressReviewMore: (reviewId: string) => void;
  onPressReviewReply: (reviewId: string) => void;
  canReplyToReviews?: boolean;
  reviewActionsModalVisible: boolean;
  onCloseReviewActionsModal: () => void;
  onSelectReviewAction: (actionId: string) => void;
  reviewActions?: ReviewActionItem[];
  reviewReportModalVisible: boolean;
  reviewReportReasonIds: string[];
  reviewReportComment: string;
  onCloseReviewReportModal: () => void;
  onToggleReviewReportReason: (reasonId: string) => void;
  onChangeReviewReportComment: (value: string) => void;
  onSubmitReviewReport: (payload: ReviewReportPayload) => void;
  onCancelReviewReport: () => void;
  reviewReplyModalVisible: boolean;
  reviewReplyText: string;
  reviewReplySubmitting?: boolean;
  onCloseReviewReplyModal: () => void;
  onChangeReviewReplyText: (value: string) => void;
  onSubmitReviewReply: () => void;
  reviewReportSubmitting?: boolean;

  /** Форма нового отзыва (покупатель), если в params передан adId. */
  showCreateReviewCta?: boolean;
  createReviewCtaLabel?: string;
  onPressCreateReview?: () => void;
  createReviewModalVisible?: boolean;
  createReviewSubtitle?: string;
  createReviewRating?: number;
  createReviewComment?: string;
  createReviewSubmitting?: boolean;
  onCloseCreateReviewModal?: () => void;
  onChangeCreateReviewRating?: (rating: number) => void;
  onChangeCreateReviewComment?: (value: string) => void;
  onSubmitCreateReview?: () => void;
};

