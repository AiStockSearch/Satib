import type { ScreenOverlayCopy, ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';

import type { ReviewsScreenStyles } from '../../Reviews.screen.styles';
import type { ReviewItemModel, ReviewsDistributionItem, ReviewsMyTabId } from '../../Reviews.types';

export type ReviewsHubScrollBodyProps = {
  styles: ReviewsScreenStyles;
  profileRatingStarFilled: string;
  reviews: ReviewItemModel[];
  overlayMode: ScreenOverlayMode;
  overlayCopy: ScreenOverlayCopy;
  onOverlayRetry?: () => void;
  listRefreshing: boolean;
  onRefresh: () => void;
  onEndReached: () => void;
  listLoadingMore: boolean;
  productLinePrefix: string;
  replyCtaLabel: string;
  onPressReviewMore: (reviewId: string) => void;
  onPressReviewReply: (reviewId: string) => void;
  canReplyToReviews?: boolean;
  showMyTabs: boolean;
  myActiveTab: ReviewsMyTabId;
  onChangeMyTab: (tab: ReviewsMyTabId) => void;
  incomingTabLabel: string;
  outgoingTabLabel: string;
  showCreateReviewCta?: boolean;
  createReviewCtaLabel?: string;
  onPressCreateReview?: () => void;
  averageRatingText: string;
  summarySubtitle: string;
  summaryReviewsCountLabel: string;
  summaryHint: string;
  distribution: ReviewsDistributionItem[];
};
