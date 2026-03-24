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
  reviewReportModalVisible: boolean;
  reviewReportReasonIds: string[];
  reviewReportComment: string;
  onCloseReviewReportModal: () => void;
  onToggleReviewReportReason: (reasonId: string) => void;
  onChangeReviewReportComment: (value: string) => void;
  onSubmitReviewReport: () => void;
  onCancelReviewReport: () => void;
  reviewReplyModalVisible: boolean;
  reviewReplyText: string;
  onCloseReviewReplyModal: () => void;
  onChangeReviewReplyText: (value: string) => void;
  onSubmitReviewReply: () => void;
};

