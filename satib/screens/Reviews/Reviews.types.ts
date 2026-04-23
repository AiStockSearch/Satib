import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';
import type { ReviewReportPayload, StatusModalIconType } from '@/components/Modal';
import type { ReviewActionItem } from '@/components/Modal/ReviewActionsModal';
import type { ScreenOverlayCopy, ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';

export type ReviewsMyTabId = 'incoming' | 'outgoing';

export type ReviewsDistributionItem = {
  stars: 1 | 2 | 3 | 4 | 5;
  percent: number;
};

export type ReviewReplyModel = {
  authorName: string;
  dateText: string;
  text: string;
};

export type ReviewsFeedbackModalVM = {
  iconType: StatusModalIconType;
  title: string;
  description: string;
  buttonLabel: string;
  primaryButtonVariant?: CtaButtonVariant;
};

export type ReviewsDeleteConfirmCopyVM = {
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
};

export type ReviewItemModel = {
  id: string;
  /** Для «входящих» — имя автора отзыва; для «исходящих» — подпись «Вы». */
  authorName: string;
  dateText: string;
  productText: string;
  text: string;
  rating: number;
  reply?: ReviewReplyModel;
  listKind?: 'incoming' | 'outgoing';
};

export type ReviewsViewProps = {
  title: string;
  averageRatingText: string;
  summarySubtitle: string;
  summaryReviewsCountLabel: string;
  summaryHint: string;
  distribution: ReviewsDistributionItem[];
  reviews: ReviewItemModel[];
  onPressBack: () => void;
  onPressReviewMore: (reviewId: string) => void;
  onPressReviewReply: (reviewId: string) => void;
  canReplyToReviews?: boolean;
  productLinePrefix: string;
  replyCtaLabel: string;
  overlayMode: ScreenOverlayMode;
  overlayCopy: ScreenOverlayCopy;
  onOverlayRetry?: () => void;
  onEndReached: () => void;
  onRefresh: () => void;
  listRefreshing: boolean;
  listLoadingMore: boolean;
  showMyTabs: boolean;
  myActiveTab: ReviewsMyTabId;
  onChangeMyTab: (tab: ReviewsMyTabId) => void;
  incomingTabLabel: string;
  outgoingTabLabel: string;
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
  reportReasons: { id: string; label: string }[];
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
  reviewsFeedbackModal: ReviewsFeedbackModalVM | null;
  onCloseReviewsFeedbackModal: () => void;
  reviewsDeleteConfirmVisible: boolean;
  reviewsDeleteConfirmCopy: ReviewsDeleteConfirmCopyVM | null;
  onConfirmReviewsDelete: () => void;
  onCloseReviewsDeleteConfirm: () => void;
  reviewsDeleteConfirmLoading: boolean;
};

/** Срез пропсов для колокированного блока модалок на экране отзывов. */
export type ReviewsScreenModalsProps = Pick<
  ReviewsViewProps,
  | 'reviewActionsModalVisible'
  | 'onCloseReviewActionsModal'
  | 'onSelectReviewAction'
  | 'reviewActions'
  | 'reviewReportModalVisible'
  | 'reviewReportReasonIds'
  | 'reviewReportComment'
  | 'onCloseReviewReportModal'
  | 'onToggleReviewReportReason'
  | 'onChangeReviewReportComment'
  | 'onSubmitReviewReport'
  | 'onCancelReviewReport'
  | 'reviewReportSubmitting'
  | 'reportReasons'
  | 'reviewReplyModalVisible'
  | 'reviewReplyText'
  | 'reviewReplySubmitting'
  | 'onCloseReviewReplyModal'
  | 'onChangeReviewReplyText'
  | 'onSubmitReviewReply'
  | 'createReviewModalVisible'
  | 'createReviewSubtitle'
  | 'createReviewRating'
  | 'createReviewComment'
  | 'createReviewSubmitting'
  | 'onCloseCreateReviewModal'
  | 'onChangeCreateReviewRating'
  | 'onChangeCreateReviewComment'
  | 'onSubmitCreateReview'
  | 'reviewsFeedbackModal'
  | 'onCloseReviewsFeedbackModal'
  | 'reviewsDeleteConfirmVisible'
  | 'reviewsDeleteConfirmCopy'
  | 'onConfirmReviewsDelete'
  | 'onCloseReviewsDeleteConfirm'
  | 'reviewsDeleteConfirmLoading'
>;
